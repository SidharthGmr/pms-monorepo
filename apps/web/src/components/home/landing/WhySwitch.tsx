'use client';

import { SWITCH_REASONS } from '@/data/landing.config';
import { cn } from '@/lib/utils';
import { ArrowRight, Check, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import SectionHeader from './SectionHeader';

// Swap list: the first time the section scrolls into view, each old habit is struck
// through and its replacement slides in beside it, one row after another. Reduced-motion
// visitors get the finished list immediately.
export default function WhySwitch() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="bg-muted/40 py-16 lg:py-24">
      <div className="container">
        <SectionHeader
          eyebrow="Why shops switch"
          title="The same work, done once"
          lead="Most shops run on a bill book, a diary for udhaar and a spreadsheet for the CA. Stocklivo replaces all three with one entry at the time of sale."
        />

        <ul className="mx-auto mt-12 max-w-4xl divide-y divide-border overflow-hidden rounded-xl border border-border bg-card shadow-lg shadow-primary/5">
          {SWITCH_REASONS.map((reason, index) => (
            <li key={reason.after} className="grid items-center gap-3 px-5 py-5 sm:grid-cols-[1fr_auto_1.1fr] sm:gap-6 sm:px-8">
              <span className="flex items-center gap-3 text-sm text-muted-foreground">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-destructive/10 text-destructive">
                  <X className="h-3 w-3" strokeWidth={3} />
                </span>
                <span className="relative">
                  {reason.before}
                  <span
                    aria-hidden
                    className={cn(
                      'absolute left-0 right-0 top-1/2 h-px origin-left bg-destructive/60 transition-transform duration-500 ease-out motion-reduce:transition-none',
                      visible ? 'scale-x-100' : 'scale-x-0'
                    )}
                    style={{ transitionDelay: `${index * 260}ms` }}
                  />
                </span>
              </span>

              <span
                aria-hidden
                className={cn(
                  'hidden h-8 w-8 items-center justify-center rounded-full bg-secondary/15 text-secondary transition-all duration-300 sm:flex motion-reduce:transition-none',
                  visible ? 'opacity-100' : 'opacity-0'
                )}
                style={{ transitionDelay: `${index * 260 + 150}ms` }}
              >
                <ArrowRight className="h-4 w-4" />
              </span>

              <span
                className={cn(
                  'flex items-center gap-3 text-[15px] font-semibold tracking-tight text-foreground transition-all duration-500 ease-out motion-reduce:transition-none',
                  visible ? 'translate-x-0 opacity-100' : 'translate-x-3 opacity-0'
                )}
                style={{ transitionDelay: `${index * 260 + 220}ms` }}
              >
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-secondary text-secondary-foreground shadow-sm">
                  <Check className="h-3 w-3" strokeWidth={3} />
                </span>
                {reason.after}
              </span>
            </li>
          ))}
        </ul>

        <p className="mx-auto mt-6 max-w-4xl text-center text-sm text-muted-foreground">One entry at the counter does all four.</p>
      </div>
    </section>
  );
}
