import { PlanType } from '@pms/types';
import prisma from '../config/prisma';
import logger from '../utils/logger';

/**
 * Tiny per-instance cache of each store's plan so the expiry gate in `authenticateToken`
 * does not add a second database query to every request. On serverless the map is per
 * warm instance, so a plan change made elsewhere shows up within the TTL; same-instance
 * changes are instant because StoreService.update invalidates the entry.
 */
const TTL_MS = 60_000;

export interface PlanStatus {
  plan: PlanType;
  planExpiresAt: Date | null;
}

const cache = new Map<string, PlanStatus & { fetchedAt: number }>();

export async function getPlanStatus(storeCode: string): Promise<PlanStatus | null> {
  const cached = cache.get(storeCode);
  if (cached && Date.now() - cached.fetchedAt < TTL_MS) {
    return { plan: cached.plan, planExpiresAt: cached.planExpiresAt };
  }

  try {
    const store = await prisma.store.findUnique({
      where: { code: storeCode },
      select: { plan: true, planExpiresAt: true },
    });
    if (!store) return null;

    const status: PlanStatus = { plan: store.plan, planExpiresAt: store.planExpiresAt };
    cache.set(storeCode, { ...status, fetchedAt: Date.now() });
    return status;
  } catch (error) {
    logger.warn('plan lookup failed', { storeCode, error: error instanceof Error ? error.message : String(error) });
    return null;
  }
}

export function invalidatePlanCache(storeCode: string): void {
  cache.delete(storeCode);
}
