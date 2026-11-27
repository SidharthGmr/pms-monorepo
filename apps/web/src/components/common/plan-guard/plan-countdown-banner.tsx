'use client';

import { Button } from '@/components/ui/button';
import { usePlanStatus } from '@/hooks/usePlanStatus';
import { Crown, X } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';

/**
 * Dismissable "plan ends in N days" strip for the admin/dashboard shells. One rule covers every
 * tier: it appears inside the last 7 days of any plan, which is the whole FREE trial and the
 * final week of Plus/Pro. Dismissal is per browser session and per remaining-days count, so it
 * quietly returns next session or when the countdown drops.
 */
export default function PlanCountdownBanner() {
  const { plan, planExpired, planDaysRemaining } = usePlanStatus();
  const [dismissed, setDismissed] = useState(false);

  const visible = !planExpired && planDaysRemaining !== null && planDaysRemaining <= 7;
  const dismissKey = `plan-banner-${planDaysRemaining}`;

  useEffect(() => {
    if (!visible) return;
    try {
      setDismissed(sessionStorage.getItem(dismissKey) === '1');
    } catch {
      setDismissed(false);
    }
  }, [visible, dismissKey]);

  if (!visible || dismissed) return null;

  const daysText = planDaysRemaining === 0 ? 'today' : planDaysRemaining === 1 ? 'in 1 day' : `in ${planDaysRemaining} days`;

  const dismiss = () => {
    setDismissed(true);
    try {
      sessionStorage.setItem(dismissKey, '1');
    } catch {
      // Private windows may block storage; the banner just reappears next render cycle.
    }
  };

  return (
    <div className="flex items-center gap-3 border-b border-border bg-primary/10 px-4 py-2 text-sm text-foreground">
      <Crown className="h-4 w-4 shrink-0 text-primary" />
      <p className="flex-1">
        Your <span className="font-medium">{plan ?? ''}</span> plan ends {daysText}. Upgrade to keep uninterrupted access.
      </p>
      <Button asChild size="sm" variant="outline">
        <Link href="/pricing">Upgrade</Link>
      </Button>
      <Button type="button" size="icon" variant="ghost" className="h-7 w-7" onClick={dismiss} aria-label="Dismiss">
        <X className="h-4 w-4" />
      </Button>
    </div>
  );
}
