import { Button } from '@/components/ui/button';
import { BRAND } from '@/data/theme.config';
import { cn } from '@/lib/utils';
import { Check, Mail, Phone } from 'lucide-react';
import Link from 'next/link';
import GradientPanel from './gradient-panel';
import LegalToc from './legal-toc';

export type LegalSection = {
  heading: string;
  body?: readonly string[];
  list?: readonly string[];
};

const POLICY_LINKS = [
  { label: 'Privacy Policy', href: '/privacy-policy' },
  { label: 'Terms & Conditions', href: '/terms-and-conditions' },
  { label: 'Refund Policy', href: '/refund-policy' },
];

const slugify = (heading: string) =>
  heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

// Shared shell for the legal pages: gradient hero with a switcher between the three
// policies, optional highlight chips for the page's key facts, a sticky on-this-page index
// on desktop, numbered anchor sections, and a contact card at the end.
export default function LegalPage({
  title,
  path,
  updated,
  intro,
  highlights,
  sections,
}: {
  title: string;
  path: string;
  updated: string;
  intro: string;
  highlights?: readonly string[];
  sections: readonly LegalSection[];
}) {
  return (
    <>
      <GradientPanel className="border-b border-border py-10 lg:py-14">
        <div className="container">
          <div className="flex flex-wrap gap-2">
            {POLICY_LINKS.map((policy) => (
              <Link
                key={policy.href}
                href={policy.href}
                className={cn(
                  'rounded-full border px-3.5 py-1.5 text-[13px] font-semibold transition-colors',
                  policy.href === path
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border bg-card/70 text-muted-foreground hover:border-primary/30 hover:text-foreground'
                )}
              >
                {policy.label}
              </Link>
            ))}
          </div>
          <h1 className="mt-5 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">{title}</h1>
          <p className="mt-2 text-sm text-muted-foreground">Last updated: {updated}</p>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground">{intro}</p>
          {highlights && (
            <ul className="mt-6 flex flex-wrap gap-2.5">
              {highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-center gap-2 rounded-full border border-border/80 bg-card/80 py-1.5 pl-2 pr-3.5 text-[13px] font-medium text-foreground shadow-sm"
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-secondary/15 text-secondary">
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </span>
                  {highlight}
                </li>
              ))}
            </ul>
          )}
        </div>
      </GradientPanel>

      <div className="container pb-14 pt-10 lg:pb-20">
        <div className="grid gap-10 lg:grid-cols-[230px_minmax(0,1fr)] lg:gap-14">
          <aside className="hidden lg:block">
            <LegalToc items={sections.map((section) => ({ id: slugify(section.heading), heading: section.heading }))} />
          </aside>

          <div className="max-w-3xl">
            <div className="space-y-9">
              {sections.map((section, index) => (
                <section key={section.heading} id={slugify(section.heading)} className="scroll-mt-24">
                  <h2 className="flex items-baseline gap-2.5 text-lg font-semibold text-foreground">
                    <span className="text-sm font-bold tabular-nums text-secondary">{String(index + 1).padStart(2, '0')}</span>
                    {section.heading}
                  </h2>
                  {section.body?.map((paragraph) => (
                    <p key={paragraph.slice(0, 40)} className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
                      {paragraph}
                    </p>
                  ))}
                  {section.list && (
                    <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed text-muted-foreground">
                      {section.list.map((item) => (
                        <li key={item.slice(0, 40)}>{item}</li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>

            <GradientPanel className="mt-12 rounded-xl border border-border p-6 shadow-sm">
              <p className="text-sm font-semibold text-foreground">Questions about this policy?</p>
              <p className="mt-1.5 text-sm text-muted-foreground">Ask us directly, a person replies, not a bot.</p>
              <div className="mt-4 flex flex-wrap gap-2.5">
                <Button asChild icon={Mail} iconPlacement="left" className="font-semibold">
                  <a href={`mailto:${BRAND.email}`}>Contact us</a>
                </Button>
                <Button asChild variant="outline" icon={Phone} iconPlacement="left">
                  <a href={`tel:${BRAND.phone}`}>{BRAND.phone}</a>
                </Button>
              </div>
            </GradientPanel>
          </div>
        </div>
      </div>
    </>
  );
}
