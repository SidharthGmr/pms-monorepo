import StatBand from '@/components/common/stat-band';
import { Button } from '@/components/ui/button';
import { CLOSING_CTA, LANDING_HERO } from '@/data/landing.config';
import { ArrowRight, MessageCircle } from 'lucide-react';
import Link from 'next/link';

// Rides on the StatBand shell so the page closes on the same navy it opened its proof with.
// The two halves read the band's reveal attribute and fade up one after the other.
export default function ClosingCta() {
  return (
    <StatBand className="py-16">
      <div className="flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="opacity-0 group-data-[visible=true]:animate-fade-up group-data-[visible=true]:opacity-100 motion-reduce:animate-none">
          <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">{CLOSING_CTA.title}</h2>
          <p className="mt-3 max-w-xl text-base text-primary-foreground/75">{CLOSING_CTA.lead}</p>
          <ol className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-2.5">
            {CLOSING_CTA.steps.map((step, index) => (
              <li key={step} className="flex items-center gap-2.5 text-sm font-medium text-primary-foreground/90">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-secondary/60 bg-secondary/15 text-xs font-bold text-secondary">
                  {index + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
          <ul className="mt-5 flex flex-wrap items-center gap-2.5">
            {LANDING_HERO.bullets.map((bullet) => (
              <li
                key={bullet.label}
                className="flex items-center gap-2 rounded-full border border-white/15 bg-white/10 py-1.5 pl-2 pr-3.5 text-[13px] font-medium text-primary-foreground"
              >
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-secondary/25 text-secondary">
                  <bullet.icon className="h-3 w-3" />
                </span>
                {bullet.label}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-3 opacity-0 [animation-delay:150ms] group-data-[visible=true]:animate-fade-up group-data-[visible=true]:opacity-100 motion-reduce:animate-none">
          <Button asChild size="lg" variant="white" icon={ArrowRight} className="hover:bg-background/90 hover:text-foreground">
            <Link href={LANDING_HERO.primary.href}>{LANDING_HERO.primary.label}</Link>
          </Button>
          <Button asChild size="lg" variant="outline" icon={MessageCircle} iconPlacement="left" className="">
            <Link href="/contact-us">Talk to us</Link>
          </Button>
        </div>
      </div>
    </StatBand>
  );
}
