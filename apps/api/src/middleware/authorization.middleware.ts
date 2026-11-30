import { Request, Response, NextFunction } from 'express';

import { CustomResponse, PlainDto } from '@pms/types';
import { TYPES } from '../config/ioc.types';
import IUnitOfService from '../services/interfaces/iunitof.service';
import { container } from '../config/ioc.config';
import { Role } from '@prisma/client';


// Resolved once per process, not per request: the service graph is stateless and
// rebuilding ~60 transient objects on every call was measurable garbage-collection load.
const unitOfService = container.get<IUnitOfService>(TYPES.IUnitOfService);

/**
 * RBAC middleware — must be placed AFTER authenticateToken so that req.user is populated.
 * Usage: router.get('/admin', authenticateToken, authorization([Role.ADMIN]), handler)
 */
const authorization = (roles: Array<Role>) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    const userId = req.user?.userId;

    if (!userId) {
      const response: CustomResponse<PlainDto> = {
        success: false,
        message: 'Unauthorized',
      };
      return res.status(401).json(response);
    }

    // Role-only lookup: the full user DTO (profile join included) was fetched here on
    // every protected request although only the role is compared.
    const role = await unitOfService.User.getUserRole(userId);

    if (!role) {
      const response: CustomResponse<PlainDto> = {
        success: false,
        message: 'User not found',
      };
      return res.status(404).json(response);
    }

    // Ensure the user's role is contained in the authorized roles.
    const hasMatchingRole = roles.includes(role as Role);
    if (hasMatchingRole) {
      next();
    } else {
      const response: CustomResponse<PlainDto> = {
        success: false,
        message: 'Not enough permissions',
      };
      res.status(403).json(response);
      return;
    }
  };
};

export default authorization;
