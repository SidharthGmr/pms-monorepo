import { Button } from '@/components/ui/button';
import { LANDING_HERO } from '@/data/landing.config';
import { ArrowRight, Play, ReceiptIndianRupee } from 'lucide-react';
import Link from 'next/link';
import InvoiceMock from './InvoiceMock';
import { CardDescription } from '@/components/ui/card';

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden  bg-background">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-secondary/5" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(52%_62%_at_86%_14%,hsl(var(--secondary)/0.16),transparent_72%),radial-gradient(44%_54%_at_6%_92%,hsl(var(--primary)/0.09),transparent_70%)]"
      />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-2/5 bg-gradient-to-b from-transparent to-background" />
      <div className="container grid items-center gap-12 py-16 lg:grid-cols-[1.05fr_minmax(0,1fr)] lg:py-24">
        <div>
          <p className="inline-flex animate-fade-up items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1.5 text-[13px] font-semibold text-primary motion-reduce:animate-none">
            <ReceiptIndianRupee aria-hidden className="h-4 w-4" />
            {LANDING_HERO.eyebrow}
          </p>
          <h1 className="my-4 animate-fade-up text-4xl font-bold leading-[1.12] tracking-tight text-foreground [animation-delay:80ms] motion-reduce:animate-none sm:text-5xl lg:text-[4.0rem]">
            {LANDING_HERO.headline.map((line) => (
              <span key={line} className="block text-primary">
                {line}
              </span>
            ))}
            {LANDING_HERO.headlineSpan.map((line) => (
              <span key={line} className="relative inline-block pb-[0.14em] text-secondary">
                {line}
                <svg
                  aria-hidden
                  viewBox="0 0 300 12"
                  fill="none"
                  preserveAspectRatio="none"
                  className="absolute bottom-0 left-0 h-[0.14em] w-full text-secondary"
                >
                  <path
                    d="M4 8.5C58 3.5 148 2.5 296 7.5"
                    stroke="currentColor"
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeDasharray="320"
                    className="animate-draw-line motion-reduce:animate-none motion-reduce:[stroke-dashoffset:0]"
                  />
                </svg>
              </span>
            ))}
          </h1>
          <CardDescription className="animate-fade-up text-base leading-relaxed text-muted-foreground [animation-delay:160ms] motion-reduce:animate-none ">
            {LANDING_HERO.body}
          </CardDescription>

          <div className="mt-8 flex animate-fade-up flex-wrap items-center gap-3 [animation-delay:240ms] motion-reduce:animate-none">
            <Button asChild size="lg" icon={ArrowRight}>
              <Link href={LANDING_HERO.primary.href}>{LANDING_HERO.primary.label}</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-12 gap-2.5 pl-2.5 pr-6 text-base font-medium hover:border-secondary/40 hover:bg-secondary/5"
            >
              <a href={LANDING_HERO.secondary.href}>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary/12 text-secondary">
                  <Play className="fill-current" />
                </span>
                {LANDING_HERO.secondary.label}
              </a>
            </Button>
          </div>

          <ul className="mt-6 inline-flex animate-fade-up flex-col divide-y divide-border/70 rounded-xl border border-border/80 bg-card/80 shadow-sm backdrop-blur-sm [animation-delay:320ms] motion-reduce:animate-none sm:flex-row sm:divide-x sm:divide-y-0">
            {LANDING_HERO.bullets.map((bullet) => (
              <li key={bullet.label} className="flex items-center gap-2.5 px-4 py-2.5 text-[13px] font-medium text-foreground">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-secondary/12 text-secondary">
                  <bullet.icon className="h-3.5 w-3.5" />
                </span>
                {bullet.label}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative hidden pb-8 sm:block">
          <div
            aria-hidden
            className="absolute -top-11 left-0 hidden h-32 w-32 lg:block [background-image:radial-gradient(hsl(var(--primary)/0.25)_1.5px,transparent_1.5px)] [background-size:14px_14px]"
          />
          <div className="relative animate-fade-up [animation-delay:200ms] motion-reduce:animate-none">
            <InvoiceMock />
          </div>
        </div>
      </div>
    </section>
  );
}
