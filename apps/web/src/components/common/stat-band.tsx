'use client';

import { cn } from '@/lib/utils';
import type { LucideIcon } from 'lucide-react';
import { createContext, useContext, useEffect, useRef, useState } from 'react';

// Full-width band on the primary colour: dot-grid texture, two slowly drifting rings, and a
// reveal that fires the first time the band scrolls into view. The band only decorates;
// whatever is passed as children fills it. StatBandItem columns read the reveal through the
// group data attribute (fade) and context (count-up), staggering themselves by `index`.
const StatBandContext = createContext(false);

const COUNT_MS = 1400;

// "1,200+" -> prefix '', number 1200, suffix '+'; "40 lakh+" -> 40 + ' lakh+'; "4.8" keeps
// one decimal. A value with no leading number (or just text) renders as-is, uncounted.
function parseValue(value: string) {
  const match = /^([^0-9]*)([0-9,]*\.?[0-9]+)(.*)$/.exec(value);
  if (!match) return null;
  const number = Number(match[2].replace(/,/g, ''));
  if (Number.isNaN(number)) return null;
  const decimals = match[2].includes('.') ? match[2].split('.')[1].length : 0;
  return { prefix: match[1], number, decimals, suffix: match[3] };
}

function CountUpValue({ value, delayMs }: { value: string; delayMs: number }) {
  const parsed = parseValue(value);
  const target = parsed?.number ?? 0;
  const visible = useContext(StatBandContext);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!visible || !parsed) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setProgress(1);
      return;
    }
    let raf = 0;
    let started = false;
    let t0 = 0;
    const tick = (now: number) => {
      if (!started) {
        started = true;
        t0 = now;
      }
      const p = Math.min(1, (now - t0) / COUNT_MS);
      setProgress(1 - Math.pow(1 - p, 3));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    const timer = window.setTimeout(() => {
      raf = requestAnimationFrame(tick);
    }, delayMs);
    return () => {
      window.clearTimeout(timer);
      cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible, target, delayMs]);

  if (!parsed) return <>{value}</>;
  const formatted = new Intl.NumberFormat('en-IN', {
    minimumFractionDigits: parsed.decimals,
    maximumFractionDigits: parsed.decimals,
  }).format(target * progress);
  return (
    <>
      {parsed.prefix}
      {formatted}
      {parsed.suffix}
    </>
  );
}

export default function StatBand({ children, className }: { children: React.ReactNode; className?: string }) {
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
      { threshold: 0.3 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <StatBandContext.Provider value={visible}>
      <section
        ref={sectionRef}
        data-visible={visible}
        className={cn('group relative overflow-hidden bg-primary py-12 text-primary-foreground', className)}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 [background-image:radial-gradient(rgb(255_255_255/0.05)_1px,transparent_1px)] [background-size:20px_20px]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -left-24 -top-36 h-80 w-80 animate-ring-drift rounded-full border-[42px] border-white/5 motion-reduce:animate-none"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-32 -right-10 h-64 w-64 animate-ring-drift-rev rounded-full border-2 border-secondary/45 motion-reduce:animate-none"
        />

        <div className="relative container">{children}</div>
      </section>
    </StatBandContext.Provider>
  );
}

export function StatBandGrid({ children }: { children: React.ReactNode }) {
  return <dl className="grid grid-cols-2 gap-y-10 lg:grid-cols-4">{children}</dl>;
}

export function StatBandItem({ icon: Icon, label, value, index = 0 }: { icon: LucideIcon; label: string; value: string; index?: number }) {
  return (
    <div
      className="flex flex-col items-center gap-2 text-center opacity-0 group-data-[visible=true]:animate-fade-up group-data-[visible=true]:opacity-100 motion-reduce:animate-none lg:border-l lg:border-white/15 lg:first:border-l-0"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <Icon aria-hidden className="h-6 w-6 text-secondary" strokeWidth={2} />
      <dt className="text-[13px] text-primary-foreground/75">{label}</dt>
      <dd className="text-3xl font-bold tabular-nums leading-tight">
        <CountUpValue value={value} delayMs={index * 100} />
      </dd>
    </div>
  );
}
