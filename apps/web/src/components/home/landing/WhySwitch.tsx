import { SWITCH_REASONS } from '@/data/landing.config';
import { ArrowRight, Check, X } from 'lucide-react';
import SectionHeader from './SectionHeader';

// Before/after comparison card: the old way on muted ground, Stocklivo on white, rows
// paired across the divide with a single arrow badge marking the switch.
export default function WhySwitch() {
  return (
    <section className="bg-background py-16 lg:py-24">
      <div className="container">
        <SectionHeader
          eyebrow="Why shops switch"
          title="The same work, done once"
          lead="Most shops run on a bill book, a diary for udhaar and a spreadsheet for the CA. Stocklivo replaces all three with one entry at the time of sale."
        />

        <div className="relative mx-auto mt-12 max-w-5xl overflow-hidden rounded-xl border border-border shadow-lg shadow-primary/5">
          <div className="grid lg:grid-cols-2">
            <div className="bg-muted/50 p-6 sm:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">The old way</p>
              <ul className="mt-5 space-y-4">
                {SWITCH_REASONS.map((reason) => (
                  <li key={reason.before} className="flex items-start gap-3 text-sm text-muted-foreground">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-destructive/10 text-destructive">
                      <X className="h-3 w-3" strokeWidth={3} />
                    </span>
                    {reason.before}
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative overflow-hidden border-t border-border bg-gradient-to-br from-secondary/15 via-card to-primary/10 p-6 sm:p-8 lg:border-l lg:border-t-0">
              <div aria-hidden className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-secondary/15 blur-2xl" />
              <p className="relative inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-secondary-foreground shadow-sm">
                With Stocklivo
              </p>
              <ul className="relative mt-5 space-y-4">
                {SWITCH_REASONS.map((reason) => (
                  <li key={reason.after} className="flex items-start gap-3 text-[15px] font-semibold tracking-tight text-foreground">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-secondary text-secondary-foreground shadow-sm">
                      <Check className="h-3 w-3" strokeWidth={3} />
                    </span>
                    {reason.after}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <span
            aria-hidden
            className="absolute left-1/2 top-1/2 hidden h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-card text-secondary shadow-md lg:flex"
          >
            <ArrowRight className="h-4 w-4" />
          </span>
        </div>
      </div>
    </section>
  );
}
