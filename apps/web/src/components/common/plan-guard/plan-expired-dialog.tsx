'use client';

import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { usePlanStatus } from '@/hooks/usePlanStatus';
import { PlanTypeEnum } from '@pms/types';
import { Crown } from 'lucide-react';
import { signOut } from 'next-auth/react';
import Link from 'next/link';

/**
 * Global, non-dismissable gate shown once the store's plan has expired. There is deliberately
 * no cancel action and onOpenChange is ignored: the only ways out are upgrading (a super admin
 * extends the plan, after which the my-store refetch closes it) or logging out - the API keeps
 * logout and GET /stores/my-store reachable for exactly this state.
 */
export default function PlanExpiredDialog() {
  const { plan, planExpired } = usePlanStatus();

  if (!planExpired) return null;

  const isFree = plan === PlanTypeEnum.FREE || plan === undefined;

  return (
    <AlertDialog open>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle className="flex items-center gap-2">
            <Crown className="h-5 w-5 text-primary" />
            {isFree ? 'Your free trial has ended' : 'Your plan has expired'}
          </AlertDialogTitle>
        </AlertDialogHeader>
        <AlertDialogDescription>
          {isFree
            ? 'Your free 7-day validity has expired. Purchase a Plus or Pro plan to keep managing your store.'
            : `Your ${plan ?? ''} plan has expired. Renew or upgrade to keep managing your store.`}
        </AlertDialogDescription>
        <AlertDialogFooter>
          <Button type="button" variant="outline" onClick={() => signOut({ callbackUrl: '/' })}>
            Log out
          </Button>
          <Button asChild>
            <Link href="/pricing">View plans</Link>
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
