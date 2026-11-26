'use client';

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { FEATURES, INDUSTRIES } from '@/data/landing.config';
import { ArrowRight, Check } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import FeatureVisual from './FeatureVisuals';
import SectionHeader from './SectionHeader';

// The tabs rotate every 3s, driven by the progress bar on the active tab: when its fill
// animation ends, the next tab opens, so the timer and the visual can never drift apart.
// Hovering the section pauses the bar (and so the rotation); picking a tab by hand stops
// the tour for good. Reduced-motion visitors get no bar animation and no rotation.
// One soft tint per card, applied by index. Written out in full because Tailwind's JIT
// scans for literal class names; the selected card drops its tint for the navy merge.
const CARD_TINTS = [
  {
    card: 'border-amber-500/30 bg-amber-500/10 hover:border-amber-500/50',
    icon: 'bg-amber-500/15 text-amber-600 dark:text-amber-400',
    ghost: 'text-amber-600/10 dark:text-amber-400/10',
    solid: 'border-amber-500 bg-amber-500/20 shadow-amber-500/20',
    panel: 'border-amber-500/40 bg-amber-500/10 shadow-amber-500/10',
    bar: 'bg-amber-600/70',
  },
  {
    card: 'border-emerald-500/30 bg-emerald-500/10 hover:border-emerald-500/50',
    icon: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400',
    ghost: 'text-emerald-600/10 dark:text-emerald-400/10',
    solid: 'border-emerald-500 bg-emerald-500/20 shadow-emerald-500/20',
    panel: 'border-emerald-500/40 bg-emerald-500/10 shadow-emerald-500/10',
    bar: 'bg-emerald-600/70',
  },
  {
    card: 'border-blue-500/30 bg-blue-500/10 hover:border-blue-500/50',
    icon: 'bg-blue-500/15 text-blue-600 dark:text-blue-400',
    ghost: 'text-blue-600/10 dark:text-blue-400/10',
    solid: 'border-blue-500 bg-blue-500/20 shadow-blue-500/20',
    panel: 'border-blue-500/40 bg-blue-500/10 shadow-blue-500/10',
    bar: 'bg-blue-600/70',
  },
  {
    card: 'border-violet-500/30 bg-violet-500/10 hover:border-violet-500/50',
    icon: 'bg-violet-500/15 text-violet-600 dark:text-violet-400',
    ghost: 'text-violet-600/10 dark:text-violet-400/10',
    solid: 'border-violet-500 bg-violet-500/20 shadow-violet-500/20',
    panel: 'border-violet-500/40 bg-violet-500/10 shadow-violet-500/10',
    bar: 'bg-violet-600/70',
  },
  {
    card: 'border-rose-500/30 bg-rose-500/10 hover:border-rose-500/50',
    icon: 'bg-rose-500/15 text-rose-600 dark:text-rose-400',
    ghost: 'text-rose-600/10 dark:text-rose-400/10',
    solid: 'border-rose-500 bg-rose-500/20 shadow-rose-500/20',
    panel: 'border-rose-500/40 bg-rose-500/10 shadow-rose-500/10',
    bar: 'bg-rose-600/70',
  },
  {
    card: 'border-cyan-500/30 bg-cyan-500/10 hover:border-cyan-500/50',
    icon: 'bg-cyan-500/15 text-cyan-600 dark:text-cyan-400',
    ghost: 'text-cyan-600/10 dark:text-cyan-400/10',
    solid: 'border-cyan-500 bg-cyan-500/20 shadow-cyan-500/20',
    panel: 'border-cyan-500/40 bg-cyan-500/10 shadow-cyan-500/10',
    bar: 'bg-cyan-600/70',
  },
];

export default function FeatureTabs() {
  const [activeKey, setActiveKey] = useState(FEATURES[0].key);
  const [autoPlay, setAutoPlay] = useState(true);
  const [hovered, setHovered] = useState(false);

  const activeIndex = Math.max(
    0,
    FEATURES.findIndex((feature) => feature.key === activeKey)
  );
  const active = FEATURES[activeIndex];

  const selectTab = (key: string) => {
    setAutoPlay(false);
    setActiveKey(key);
  };

  const activeTint = CARD_TINTS[activeIndex % CARD_TINTS.length];

  const advance = () => setActiveKey(FEATURES[(activeIndex + 1) % FEATURES.length].key);

  return (
    <section id="features" className="scroll-mt-20 bg-background py-16 lg:py-24">
      <div className="container">
        <SectionHeader
          eyebrow="Everything a shop needs"
          title="Built for the counter, not the back office"
          lead="Six modules that share one set of data. A sale updates stock, posts to the ledger and shows up in GST reports, with no re-entry."
        />

        <div className="my-10" onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
          <div
            role="tablist"
            aria-orientation="horizontal"
            className="-mx-4 flex gap-3 overflow-x-auto px-4 pb-2 lg:mx-0 lg:grid lg:grid-cols-6 lg:px-0 lg:pb-0"
          >
            {FEATURES.map((feature, index) => {
              const selected = feature.key === active.key;
              const tint = CARD_TINTS[index % CARD_TINTS.length];
              return (
                <button
                  key={feature.key}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => selectTab(feature.key)}
                  className={cn(
                    'relative w-40 shrink-0 overflow-hidden rounded-xl  p-4 text-left transition-colors lg:w-auto',
                    selected ? cn('  border shadow-lg', tint.solid) : cn('hover:shadow-sm', tint.card)
                  )}
                >
                  <span
                    aria-hidden
                    className={cn('pointer-events-none absolute right-2 top-2 text-2xl font-extrabold leading-none tabular-nums', tint.ghost)}
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className={cn('relative flex h-9 w-9 items-center justify-center rounded-lg', tint.icon)}>
                    <feature.icon className="h-[18px] w-[18px]" />
                  </span>
                  <span className={cn('mt-3 block text-sm font-semibold', 'text-foreground')}>{feature.label}</span>
                  <span className={cn('mt-0.5 block text-xs leading-snug', 'text-muted-foreground')}>{feature.tagline}</span>
                  {selected && autoPlay && (
                    <span
                      key={active.key}
                      aria-hidden
                      onAnimationEnd={advance}
                      className={cn('absolute inset-x-0 bottom-0 h-0.5 origin-left animate-tab-progress motion-reduce:animate-none', tint.bar)}
                      style={{ animationPlayState: hovered ? 'paused' : 'running' }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            className={cn(
              'mt-2 overflow-hidden rounded-xl border shadow-lg',
              activeTint.panel,
              activeIndex === 0 && 'lg:rounded-tl-none',
              activeIndex === FEATURES.length - 1 && 'lg:rounded-tr-none'
            )}
          >
            <div className="grid lg:min-h-[420px] lg:grid-cols-[1.05fr_minmax(0,0.95fr)]">
              <div key={active.key} className="flex flex-col p-6 sm:p-10">
                <div className="animate-fade-up [animation-duration:400ms] motion-reduce:animate-none">
                  <p
                    className={cn(
                      'inline-flex items-center gap-2 rounded-full py-1.5 pl-2.5 pr-3.5 text-xs font-bold uppercase tracking-[0.14em]',
                      activeTint.icon
                    )}
                  >
                    <active.icon className="h-4 w-4" />
                    {active.label}
                  </p>
                  <h3 className="mt-4 text-2xl font-semibold tracking-tight text-foreground sm:text-[1.7rem]">{active.title}</h3>
                  <p className="mt-3 max-w-xl text-base leading-relaxed text-muted-foreground">{active.body}</p>
                </div>

                <ul className="mt-7 grid gap-x-6 gap-y-3.5 sm:grid-cols-2">
                  {active.points.map((point, index) => (
                    <li
                      key={point}
                      className="flex animate-fade-up items-start gap-2.5 text-sm font-medium text-foreground [animation-duration:400ms] motion-reduce:animate-none"
                      style={{ animationDelay: `${150 + index * 80}ms` }}
                    >
                      <span className={cn('mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full', activeTint.icon)}>
                        <Check className="h-3 w-3" strokeWidth={3} />
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex animate-fade-up flex-wrap items-center gap-4 pt-8 [animation-delay:300ms] [animation-duration:400ms] motion-reduce:animate-none">
                  <Button asChild icon={ArrowRight} className="h-11 px-6 font-semibold">
                    <Link href="/sign-up">Sign up for free</Link>
                  </Button>
                  <span className="text-sm text-muted-foreground">Free for one store. No card needed.</span>
                </div>
              </div>

              <div className="relative flex items-center justify-center border-t border-border/40 p-6 sm:p-10 lg:border-l lg:border-t-0">
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 [background-image:radial-gradient(hsl(var(--primary)/0.1)_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_78%)]"
                />
                <div
                  key={`${active.key}-visual`}
                  className="relative w-full max-w-sm animate-fade-up [animation-delay:80ms] [animation-duration:450ms] motion-reduce:animate-none"
                >
                  <FeatureVisual featureKey={active.key} />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center">
          <SectionHeader
            size="sm"
            title="Made for every kind of shop"
            lead="Item masters, tax rates and print formats come pre-set for the trade you pick during setup."
          />
          <ul className="mt-6 flex flex-wrap justify-center gap-2.5">
            {INDUSTRIES.map((industry) => (
              <li
                key={industry.label}
                className="flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground shadow-sm"
              >
                <industry.icon className="h-4 w-4 shrink-0 text-secondary" />
                {industry.label}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
