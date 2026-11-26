'use client';

import GradientPanel from '@/components/common/gradient-panel';
import { Button } from '@/components/ui/button';
import { PRICING } from '@/data/landing.config';
import { formatPrice } from '@/lib/format-price';
import { cn } from '@/lib/utils';
import { ArrowRight, Check } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import SectionHeader from './SectionHeader';

// Three plans with a monthly/yearly switch. Yearly shows the struck monthly price next to
// the discounted one and the billed-per-year total; the free trial ignores the toggle.
export default function Pricing() {
  const [yearly, setYearly] = useState(true);
  const discountPct = Math.round(PRICING.yearlyDiscount * 100);

  return (
    <section id="pricing" className="scroll-mt-20 pb-16 lg:pb-24">
      <div className="container">
        <GradientPanel className="mt-8 rounded-xl border border-border p-6 shadow-sm">
          <SectionHeader
            eyebrow="Pricing"
            title="One counter or a chain, priced for both"
            lead="Start with a week of everything, free. Pick a plan only when the shop is ready."
          />

          <div className="mt-10 flex flex-col items-center gap-3">
            <div role="group" aria-label="Billing period" className="inline-flex items-center rounded-full border border-border bg-muted/60 p-1">
              <button
                type="button"
                aria-pressed={!yearly}
                onClick={() => setYearly(false)}
                className={cn(
                  'rounded-full px-5 py-2 text-sm font-semibold transition-colors',
                  !yearly ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'
                )}
              >
                Monthly
              </button>
              <button
                type="button"
                aria-pressed={yearly}
                onClick={() => setYearly(true)}
                className={cn(
                  'flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold transition-colors',
                  yearly ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'
                )}
              >
                Yearly
                <span className="rounded-full bg-secondary/15 px-2 py-0.5 text-[11px] font-bold text-secondary">Save {discountPct}%</span>
              </button>
            </div>
            <p className="text-sm text-muted-foreground">{PRICING.trustLine}</p>
          </div>

          <div className="mx-auto mt-10 grid max-w-5xl gap-5 lg:grid-cols-3">
            {PRICING.plans.map((plan) => {
              const paid = plan.monthly > 0;
              const monthlyShown = paid && yearly ? Math.round(plan.monthly * (1 - PRICING.yearlyDiscount)) : plan.monthly;
              const billedYearly = Math.round(plan.monthly * 12 * (1 - PRICING.yearlyDiscount));
              const Panel = plan.featured ? GradientPanel : 'div';

              return (
                <div key={plan.key} className="relative">
                  {plan.featured && (
                    <span className="absolute -top-3 left-1/2 z-10 -translate-x-1/2 rounded-full bg-secondary px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-secondary-foreground shadow-sm">
                      Most popular
                    </span>
                  )}
                  <Panel
                    className={cn(
                      'flex h-full flex-col rounded-xl border p-6 sm:p-7',
                      plan.featured ? 'border-secondary/50 shadow-lg shadow-secondary/10' : 'border-border bg-card shadow-sm'
                    )}
                  >
                    <div className="flex flex-col">
                      <h3 className="text-lg font-bold text-foreground">{plan.name}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">{plan.tagline}</p>

                      <div className="mt-5 flex items-baseline gap-2">
                        {paid && yearly && (
                          <span className="text-base font-medium text-muted-foreground line-through">{formatPrice(plan.monthly)}</span>
                        )}
                        <span className="text-4xl font-bold tabular-nums tracking-tight text-foreground">{formatPrice(monthlyShown)}</span>
                        <span className="text-sm text-muted-foreground">{paid ? '/month' : 'for 7 days'}</span>
                      </div>
                      <p className="mt-1.5 text-xs text-muted-foreground">
                        {paid && yearly ? `Billed yearly at ${formatPrice(billedYearly)}` : plan.note}
                      </p>

                      <Button asChild icon={ArrowRight} variant={plan.featured ? 'default' : 'outline'} className="mt-6 h-11 w-full font-semibold">
                        <Link href={plan.cta.href}>{plan.cta.label}</Link>
                      </Button>

                      <p className="mt-6 text-xs font-bold uppercase tracking-wider text-muted-foreground">{plan.includesLabel}</p>
                      <ul className="mt-3 space-y-2.5">
                        {plan.features.map((feature) => (
                          <li key={feature} className="flex items-start gap-2.5 text-sm text-foreground">
                            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-secondary/15 text-secondary">
                              <Check className="h-3 w-3" strokeWidth={3} />
                            </span>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Panel>
                </div>
              );
            })}
          </div>
        </GradientPanel>
      </div>
    </section>
  );
}
