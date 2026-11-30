import { NextFunction, Request, Response } from "express";
import { container } from "../config/ioc.config";
import { TYPES } from "../config/ioc.types";
import { CustomResponse, PlainDto, Roles } from '@pms/types';
import IUnitOfService from "../services/interfaces/iunitof.service";
import { ACCESS_TOKEN_TYPE, verifySessionToken } from "../utils/token.util";
import { getPlanStatus } from "../utils/plan-cache.util";
import config from "../config";

const unauthorized = (res: Response, message: string) => {
  const response: CustomResponse<PlainDto> = {
    success: false,
    message,
  };
  res.status(401).json(response);
};

const planExpired = (res: Response) => {
  const response: CustomResponse<PlainDto> = {
    success: false,
    message: "Your plan has expired. Please upgrade to Plus or Pro to continue.",
    errorCode: "PLAN_EXPIRED",
  };
  res.status(402).json(response);
};

// Resolved once per process: the service graph is stateless, and this middleware runs on
// every authenticated request.
const unitOfService = container.get<IUnitOfService>(TYPES.IUnitOfService);

const createAuthMiddleware =
  (opts: { enforcePlan: boolean }) => async (req: Request, res: Response, next: NextFunction) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return unauthorized(res, "Token missing");
    }

    const token = authHeader.split(" ")[1];
    if (!token) {
      return unauthorized(res, "Token missing");
    }

    if (!config.jwt.secret) {
      const response: CustomResponse<PlainDto> = {
        success: false,
        message: "JWT secret not configured",
      };
      res.status(500).json(response);
      return;
    }

    try {
      const decoded = verifySessionToken(token);

      if (decoded.type !== ACCESS_TOKEN_TYPE) {
        return unauthorized(res, "Invalid or expired token");
      }

      const sessionId = decoded.sid;
      if (!sessionId) {
        return unauthorized(res, "Session is no longer valid. Please login again.");
      }

      const session = await unitOfService.UserSession.validateAccessToken(sessionId, token);

      if (!session) {
        return unauthorized(res, "Session has expired or been revoked. Please login again.");
      }

      req.user = {
        userId: decoded.userId as string,
        name: decoded.name,
        email: decoded.email,
        role: decoded.role,
        storeCode: decoded.storeCode,
        sessionId,
      };

      // Plan expiry gate: an expired account keeps its session (so logout and the plan-info
      // endpoint still work) but every enforced route answers 402 until the plan is renewed.
      // SUPER_ADMIN has no tenant store, and a missing store fails open - the gate guards
      // billing, it must never block on infrastructure noise.
      if (opts.enforcePlan && req.user.role !== Roles.SUPER_ADMIN && req.user.storeCode) {
        const planStatus = await getPlanStatus(req.user.storeCode);
        if (planStatus?.planExpiresAt && planStatus.planExpiresAt.getTime() <= Date.now()) {
          return planExpired(res);
        }
      }

      return next();
    } catch {
      return unauthorized(res, "Invalid or expired token");
    }
  };

export const authenticateToken = createAuthMiddleware({ enforcePlan: true });

/** Same authentication, no plan gate - only for routes an expired account must still reach (logout, sessions, my-store). */
export const authenticateTokenNoPlanCheck = createAuthMiddleware({ enforcePlan: false });
