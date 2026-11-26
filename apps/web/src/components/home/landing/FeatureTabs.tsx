'use client';

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { FEATURES } from '@/data/landing.config';
import { ArrowRight, Check } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import FeatureVisual from './FeatureVisuals';
import SectionHeader from './SectionHeader';

// The tabs rotate every 3s, driven by the progress bar on the active tab: when its fill
// animation ends, the next tab opens, so the timer and the visual can never drift apart.
// Hovering the section pauses the bar (and so the rotation); picking a tab by hand stops
// the tour for good. Reduced-motion visitors get no bar animation and no rotation.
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

  const advance = () => setActiveKey(FEATURES[(activeIndex + 1) % FEATURES.length].key);

  return (
    <section id="features" className="scroll-mt-20 bg-background py-16 lg:py-24">
      <div className="container">
        <SectionHeader
          eyebrow="Everything a shop needs"
          title="Built for the counter, not the back office"
          lead="Six modules that share one set of data. A sale updates stock, posts to the ledger and shows up in GST reports, with no re-entry."
        />

        <div className="mt-10" onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
          <div
            role="tablist"
            aria-orientation="horizontal"
            className="-mx-4 flex gap-3 overflow-x-auto px-4 pb-2 lg:mx-0 lg:grid lg:grid-cols-6 lg:px-0 lg:pb-0"
          >
            {FEATURES.map((feature) => {
              const selected = feature.key === active.key;
              return (
                <button
                  key={feature.key}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => selectTab(feature.key)}
                  className={cn(
                    'relative w-40 shrink-0 overflow-hidden rounded-xl border p-4 text-left transition-colors lg:w-auto',
                    selected
                      ? 'border-primary bg-primary text-primary-foreground shadow-lg shadow-primary/20'
                      : 'border-border bg-card hover:border-primary/30 hover:shadow-sm'
                  )}
                >
                  <span
                    className={cn(
                      'flex h-9 w-9 items-center justify-center rounded-lg',
                      selected ? 'bg-primary-foreground/15 text-primary-foreground' : 'bg-primary/10 text-primary'
                    )}
                  >
                    <feature.icon className="h-[18px] w-[18px]" />
                  </span>
                  <span className={cn('mt-3 block text-sm font-semibold', selected ? 'text-primary-foreground' : 'text-foreground')}>
                    {feature.label}
                  </span>
                  <span className={cn('mt-0.5 block text-xs leading-snug', selected ? 'text-primary-foreground/70' : 'text-muted-foreground')}>
                    {feature.tagline}
                  </span>
                  {selected && autoPlay && (
                    <span
                      key={active.key}
                      aria-hidden
                      onAnimationEnd={advance}
                      className="absolute inset-x-0 bottom-0 h-0.5 origin-left animate-tab-progress bg-primary-foreground/50 motion-reduce:animate-none"
                      style={{ animationPlayState: hovered ? 'paused' : 'running' }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div role="tabpanel" className="mt-8 overflow-hidden rounded-xl border border-border/70 bg-card shadow-lg shadow-primary/5">
            <div className="grid lg:min-h-[420px] lg:grid-cols-[1.05fr_minmax(0,0.95fr)]">
              <div key={active.key} className="animate-fade-up p-6 [animation-duration:400ms] motion-reduce:animate-none sm:p-10">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-secondary">{active.label}</p>
                <h3 className="mt-3 text-2xl font-semibold tracking-tight text-foreground sm:text-[1.7rem]">{active.title}</h3>
                <p className="mt-3 max-w-xl text-base leading-relaxed text-muted-foreground">{active.body}</p>
                <ul className="mt-6 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                  {active.points.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-sm text-foreground">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-secondary" />
                      {point}
                    </li>
                  ))}
                </ul>
                <Button asChild icon={ArrowRight} className="mt-8 h-11 px-6 font-semibold">
                  <Link href="/sign-up">Sign up for free</Link>
                </Button>
              </div>

              <div className="relative flex items-center justify-center border-t border-border/60 bg-gradient-to-br from-primary/[0.06] via-secondary/[0.07] to-primary/[0.04] p-6 sm:p-10 lg:border-l lg:border-t-0">
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 [background-image:radial-gradient(hsl(var(--primary)/0.12)_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_78%)]"
                />
                <div key={`${active.key}-visual`} className="relative w-full max-w-sm animate-fade-up [animation-delay:80ms] [animation-duration:450ms] motion-reduce:animate-none">
                  <FeatureVisual featureKey={active.key} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
