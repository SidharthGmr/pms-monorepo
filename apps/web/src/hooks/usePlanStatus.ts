'use client';

import { useGetMyStore } from '@/hooks/service-hooks/useStoreService';
import { PlanType, Roles } from '@pms/types';
import { useQueryClient } from '@tanstack/react-query';
import { useSession } from 'next-auth/react';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

/** Shell prefixes whose users belong to a tenant store and are therefore subject to plan expiry. */
const GUARDED_PREFIXES = ['/admin', '/dashboard'];

export const PLAN_EXPIRED_EVENT = 'pms:plan-expired';

/**
 * Live plan state for the signed-in user's store. The source of truth is GET /stores/my-store
 * (server-computed `planExpired`/`planDaysRemaining`), never the NextAuth session - the session
 * is frozen at login and would go stale the moment a super admin extends the plan. A 402 from
 * any API call (broadcast by HttpService as PLAN_EXPIRED_EVENT) flips the state immediately and
 * refetches, so the popup opens without waiting for the next my-store read.
 */
export function usePlanStatus() {
  const { data: session, status } = useSession();
  const pathname = usePathname();
  const queryClient = useQueryClient();
  const [forceExpired, setForceExpired] = useState(false);

  const role = (session?.user as { role?: string } | undefined)?.role;
  const guarded =
    status === 'authenticated' && role !== undefined && role !== Roles.SUPER_ADMIN && GUARDED_PREFIXES.some((p) => pathname?.startsWith(p));

  const { data: myStoreResponse } = useGetMyStore(guarded);
  const store = myStoreResponse?.data?.data;

  useEffect(() => {
    const onPlanExpired = () => {
      setForceExpired(true);
      // Refetch so the state self-heals once the plan is renewed.
      queryClient.invalidateQueries({ queryKey: ['StoreService.getMyStore'] });
    };
    window.addEventListener(PLAN_EXPIRED_EVENT, onPlanExpired);
    return () => window.removeEventListener(PLAN_EXPIRED_EVENT, onPlanExpired);
  }, [queryClient]);

  // A fresh my-store read saying the plan is active clears a stale forced flag (post-upgrade).
  useEffect(() => {
    if (forceExpired && store && store.planExpired === false) {
      setForceExpired(false);
    }
  }, [forceExpired, store]);

  const planExpired = guarded && (store?.planExpired === true || (forceExpired && store?.planExpired !== false));

  return {
    guarded,
    plan: store?.plan as PlanType | undefined,
    planExpired,
    planDaysRemaining: store?.planDaysRemaining ?? null,
  };
}
