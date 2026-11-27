import ClosingCta from '@/components/home/landing/ClosingCta';
import SectionHeader from '@/components/home/landing/SectionHeader';
import PageBanner from '@/components/storefront/page-banner';
import GstCalculator from '@/components/tools/gst-calculator/GstCalculator';
import GstFaq from '@/components/tools/gst-calculator/GstFaq';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import config from '@/config';
import { CARD_TINTS } from '@/data/landing.config';
import {
  GST_BEYOND,
  GST_DISCLAIMER,
  GST_FAQS,
  GST_HERO,
  GST_METHODS,
  GST_RATE_CHANGES,
  GST_RATES_EFFECTIVE_FROM,
  GST_SLABS,
  GST_TYPES,
} from '@/data/gst-calculator.config';
import { cn } from '@/lib/utils';
import { ArrowDownRight, ArrowRight, ArrowUpRight, Check, Equal, Info, X } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: `GST calculator - add or remove GST at 5%, 18% and 40% | ${config.appName}`,
  description:
    'Free GST calculator for Indian businesses. Enter an amount, pick a slab, and get the taxable value, GST and the CGST / SGST / IGST split for same-state or inter-state sales.',
  alternates: { canonical: '/tools/gst-calculator/' },
};

// Public tool page. The calculator sits in the hero rather than below it, because the thing
// the visitor came for should not need a scroll; everything under it is the reference material
// that makes the page worth landing on. Rate data all comes from gst-calculator.config.
const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: GST_FAQS.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: { '@type': 'Answer', text: item.a },
  })),
};

const IMPACT_ICON = { down: ArrowDownRight, up: ArrowUpRight, same: Equal } as const;
const IMPACT_TONE = { down: 'text-secondary', up: 'text-destructive', same: 'text-muted-foreground' } as const;

// The split section shows the same ₹10,000 sale as two printed bill footers, because the
// bottom of the bill is where a shopkeeper actually meets this rule: the local one carries
// two tax lines, the inter-state one carries one, and both end on the same total. Swatch
// colour is the destination - primary (navy) money goes to the Centre, secondary (teal)
// stays with the state.
const SPLIT_BILLS = [
  {
    title: 'Sold inside your state',
    chip: 'CGST + SGST',
    lines: [
      { label: 'Taxable value', amount: '₹10,000', swatch: null },
      { label: 'CGST @ 9%', amount: '₹900', swatch: 'bg-primary' },
      { label: 'SGST @ 9%', amount: '₹900', swatch: 'bg-secondary' },
    ],
    total: '₹11,800',
    goes: '₹900 to the Centre, ₹900 to your state',
  },
  {
    title: 'Sold to another state',
    chip: 'IGST only',
    lines: [
      { label: 'Taxable value', amount: '₹10,000', swatch: null },
      { label: 'IGST @ 18%', amount: '₹1,800', swatch: 'bg-primary' },
    ],
    total: '₹11,800',
    goes: '₹1,800 to the Centre, shared with the destination state',
  },
];

function BillSlip({ bill }: { bill: (typeof SPLIT_BILLS)[number] }) {
  return (
    <article className="flex min-w-0 flex-1 flex-col overflow-hidden rounded-xl border border-border bg-card shadow-sm">
      <div className="flex items-center justify-between gap-3 border-b border-border bg-muted/40 px-5 py-3.5 sm:px-6">
        <h3 className="text-sm font-semibold text-foreground">{bill.title}</h3>
        <span className="rounded-full border border-secondary/30 bg-secondary/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-secondary">
          {bill.chip}
        </span>
      </div>

      <dl className="flex flex-1 flex-col px-5 pt-2 sm:px-6">
        {bill.lines.map((line) => (
          <div
            key={line.label}
            className="flex items-center justify-between gap-4 border-b border-dashed border-border/80 py-3 text-sm last:border-b-0"
          >
            <dt className="flex items-center gap-2 text-muted-foreground">
              {line.swatch && <span aria-hidden className={cn('h-2.5 w-2.5 rounded-[3px]', line.swatch)} />}
              {line.label}
            </dt>
            <dd className="font-medium tabular-nums text-foreground">{line.amount}</dd>
          </div>
        ))}

        <div className="mt-auto flex items-baseline justify-between gap-4 border-t-4 border-double border-foreground/25 py-3.5">
          <dt className="text-sm font-bold text-foreground">Invoice total</dt>
          <dd className="text-xl font-bold tabular-nums text-foreground">{bill.total}</dd>
        </div>
      </dl>

      <p className="flex items-center gap-1.5 border-t border-border bg-muted/40 px-5 py-3 text-xs text-muted-foreground sm:px-6">
        <ArrowRight aria-hidden className="h-3 w-3 shrink-0 text-secondary" />
        {bill.goes}
      </p>
    </article>
  );
}

export default function Page() {
  return (
    <div className="min-h-screen bg-background text-foreground antialiased">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      <PageBanner
        eyebrow={GST_HERO.eyebrow}
        title={GST_HERO.title}
        // description={GST_HERO.lead}
        // crumbs={[{ label: 'Home', href: '/' }, { label: 'Tools' }, { label: 'GST calculator' }]}
      />

      <section className="border-b border-border bg-muted/40 py-10 lg:py-16">
        <div className="container">
          <div className="flex flex-col-reverse gap-10 lg:flex-row lg:items-start lg:gap-14">
            <div className="min-w-0 lg:w-6/12 ">
              <SectionHeader
                align="left"
                eyebrow="The slabs"
                title="Four rates, and what sits in each"
                lead="Since 22 September 2025 almost everything bills at 0%, 5% or 18%. The 40% rate is a short list of sin and luxury goods, not a general luxury tax."
                className="max-w-2xl"
                size="sm"
              />

              <ul className="mt-8 border-t border-border">
                {GST_SLABS.map((slab) => (
                  <li key={slab.rate} className="flex flex-col gap-3 border-b border-border py-6 sm:flex-row sm:gap-8 sm:py-7">
                    <div className="sm:w-36 sm:shrink-0">
                      <p className="text-4xl font-bold tabular-nums leading-none tracking-tight text-foreground">{slab.rate}%</p>
                      <p className="mt-1.5 text-xs font-bold uppercase tracking-wider text-secondary">{slab.name}</p>
                      <div aria-hidden className="mt-2.5 h-1 w-24 rounded-full bg-border/70">
                        <div className="h-1 rounded-full bg-secondary" style={{ width: `${Math.max((slab.rate / 40) * 100, 5)}%` }} />
                      </div>
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-medium text-foreground">{slab.blurb}</p>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{slab.examples}</p>
                    </div>
                  </li>
                ))}
              </ul>

              <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
                Rates on this page follow the slab structure in force from {GST_RATES_EFFECTIVE_FROM}, when the five-slab system was cut to four.
              </p>
            </div>
            <div className="min-w-0 lg:sticky lg:top-24 lg:flex-1">
              <GstCalculator />
              <ul className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
                {GST_HERO.points.map((point) => (
                  <li key={point} className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                    <Check className="h-3.5 w-3.5 shrink-0 text-secondary" strokeWidth={3} />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="container">
          <SectionHeader
            align="left"
            eyebrow="What changed"
            title="Old rate, new rate"
            lead="The ten changes a counter notices first. If you still re-issue invoices dated before the change, bill them on the old rate."
            className="max-w-2xl"
          />

          <div className="mt-10 overflow-hidden rounded-xl border border-border bg-card shadow-sm">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="text-xs font-bold uppercase tracking-wider">Item</TableHead>
                  <TableHead className="text-right text-xs font-bold uppercase tracking-wider">Old rate</TableHead>
                  <TableHead className="text-right text-xs font-bold uppercase tracking-wider">New rate</TableHead>
                  <TableHead className="text-right text-xs font-bold uppercase tracking-wider">Effect</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {GST_RATE_CHANGES.map((row) => {
                  const Icon = IMPACT_ICON[row.direction];
                  return (
                    <TableRow key={row.item} className="hover:bg-muted/40">
                      <TableCell className="py-3.5 font-medium text-foreground">{row.item}</TableCell>
                      <TableCell className="py-3.5 text-right tabular-nums text-muted-foreground line-through">{row.old}</TableCell>
                      <TableCell className="py-3.5 text-right font-semibold tabular-nums text-foreground">{row.now}</TableCell>
                      <TableCell className={cn('py-3.5 text-right text-sm font-medium', IMPACT_TONE[row.direction])}>
                        <span className="inline-flex items-center gap-1.5">
                          <Icon className="h-3.5 w-3.5" />
                          {row.impact}
                        </span>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-gradient-to-br from-secondary/[0.07] via-background to-primary/[0.05] py-16 lg:py-24">
        <div className="container">
          <SectionHeader
            align="left"
            eyebrow="CGST, SGST, IGST"
            title="One rate, split two ways"
            lead="The customer pays the same total wherever they are. What changes is how the tax prints - two halves on a local bill, one line on an out-of-state one."
            className="max-w-2xl"
          />

          {/* Two bill footers for the same ₹10,000 sale: the local one prints two tax lines,
              the inter-state one prints one, and both end on ₹11,800 - which the badge in the
              middle column says out loud (a real column, so it never covers the amounts).
              Dashed rules and a double rule over the total keep the print feel; totals sit on
              mt-auto so the shorter IGST slip still lines up. */}
          <div className="mt-10 flex flex-col items-stretch gap-4 lg:flex-row lg:gap-5">
            <BillSlip bill={SPLIT_BILLS[0]} />
            <span className="flex shrink-0 items-center justify-center gap-1.5 self-center rounded-full border border-border bg-card px-4 py-2 text-xs font-bold text-foreground shadow-md">
              <Equal aria-hidden className="h-3.5 w-3.5 text-secondary" strokeWidth={3} />
              Same total, either way
            </span>
            <BillSlip bill={SPLIT_BILLS[1]} />
          </div>

          <p className="mx-auto mt-6 flex max-w-3xl items-start gap-2.5 text-xs leading-relaxed text-muted-foreground">
            <Info aria-hidden className="mt-0.5 h-4 w-4 shrink-0" />
            Same ₹1,800 of tax either way - the only thing that changes is how it prints. Charging CGST + SGST on an inter-state sale (or IGST on a
            local one) is the mistake the return catches later.
          </p>

          <dl className="mt-6 grid gap-6 rounded-xl border border-border bg-muted/40 p-6 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-border sm:p-0">
            {GST_TYPES.map((type) => (
              <div key={type.code} className="sm:px-6 sm:py-5">
                <dt className="flex items-center gap-2 text-sm font-bold tracking-tight text-foreground">
                  <type.icon aria-hidden className="h-4 w-4 text-secondary" strokeWidth={2} />
                  {type.code}
                  <span className="font-normal text-muted-foreground">{type.name}</span>
                </dt>
                <dd className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                  {type.whenItApplies}. {type.share}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="border-y border-border bg-muted/40 py-16 lg:py-24">
        <div className="container flex flex-col gap-10 lg:flex-row lg:gap-16">
          {/* Left states the trap with real numbers instead of describing it; right runs each
              direction as a navy calculation tape - window dots, a # comment for when it
              applies, the two formula lines, then the worked example with the answer in teal.
              Same navy as the calculator masthead, so "this is the machine" reads throughout. */}
          <div className="min-w-0 lg:w-5/12">
            <SectionHeader
              align="left"
              eyebrow="The arithmetic"
              title="Working out GST"
              lead="Add it onto a base price, or pull it out of an MRP that already includes it. Two lines of arithmetic either way - the same two the calculator above runs."
            />

            <div className="mt-8 overflow-hidden rounded-xl border border-border bg-card shadow-sm">
              <p className="border-b border-border bg-muted/40 px-5 py-3 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                The classic mistake
              </p>
              <div className="space-y-3 px-5 py-4 font-mono text-[13px]">
                <p className="flex items-start gap-2.5 text-muted-foreground">
                  <X aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-destructive" strokeWidth={3} />
                  <span className="line-through decoration-destructive/60">1,180 x 18 / 100 = Rs 212.40 tax</span>
                </p>
                <p className="flex items-start gap-2.5 text-foreground">
                  <Check aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-secondary" strokeWidth={3} />
                  <span>1,180 x 100 / 118 = Rs 1,000, so Rs 180 tax</span>
                </p>
              </div>
              <p className="border-t border-border px-5 py-3 text-xs leading-relaxed text-muted-foreground">
                A tax-inclusive price is 118% of the taxable value, not 100% - taking 18% straight off it overstates the tax.
              </p>
            </div>
          </div>

          <div className="grid min-w-0 gap-5 sm:grid-cols-2 lg:flex-1">
            {GST_METHODS.map((method) => (
              <div
                key={method.key}
                className="flex flex-col overflow-hidden rounded-xl bg-primary text-primary-foreground shadow-xl shadow-primary/20"
              >
                <div className="flex items-center justify-between gap-3 border-b border-primary-foreground/15 px-5 py-3">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-primary-foreground/70">{method.title}</span>
                  <span className="flex gap-1" aria-hidden>
                    <span className="h-2 w-2 rounded-full bg-primary-foreground/20" />
                    <span className="h-2 w-2 rounded-full bg-primary-foreground/20" />
                    <span className="h-2 w-2 rounded-full bg-primary-foreground/20" />
                  </span>
                </div>
                <div className="flex-1 px-5 py-4 font-mono text-[13px] leading-relaxed">
                  <p className="text-primary-foreground/50"># {method.when}</p>
                  <div className="mt-3 space-y-1">
                    {method.formulas.map((formula) => (
                      <p key={formula}>{formula}</p>
                    ))}
                  </div>
                  <p className="mt-4 text-secondary">&gt; {method.exampleLabel}</p>
                  <div className="mt-1 space-y-1">
                    {method.exampleLines.map((line, index) => (
                      <p
                        key={line}
                        className={index === method.exampleLines.length - 1 ? 'font-semibold text-secondary' : 'text-primary-foreground/80'}
                      >
                        {line}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="container flex flex-col gap-10 lg:flex-row lg:gap-16">
          <div className="min-w-0 lg:w-5/12">
            <SectionHeader align="left" eyebrow={GST_BEYOND.eyebrow} title={GST_BEYOND.title} lead={GST_BEYOND.lead} />
            <Button asChild icon={ArrowRight} className="mt-6 font-semibold">
              <Link href="/sign-up">Start free</Link>
            </Button>
          </div>

          {/* The same tinted boxes the homepage feature tabs use, one tint per card by index. */}
          <ul className="grid min-w-0 gap-4 sm:grid-cols-2 lg:flex-1">
            {GST_BEYOND.items.map((item, index) => {
              const tint = CARD_TINTS[index % CARD_TINTS.length];
              return (
                <li key={item.title} className={cn('relative overflow-hidden rounded-xl border p-5 transition-colors', tint.card)}>
                  <span
                    aria-hidden
                    className={cn('pointer-events-none absolute right-3 top-2.5 text-2xl font-extrabold leading-none tabular-nums', tint.ghost)}
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className={cn('relative flex h-9 w-9 items-center justify-center rounded-lg', tint.icon)}>
                    <item.icon className="h-[18px] w-[18px]" />
                  </span>
                  <p className="mt-3 font-semibold text-foreground">{item.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="border-t border-border bg-muted/40 py-16 lg:py-24">
        <div className="container">
          <SectionHeader
            align="left"
            eyebrow="Questions"
            title="GST, answered plainly"
            lead="The things shopkeepers actually ask about rates, splits and what to bill on."
            className="max-w-2xl"
          />
          <div className="mt-10">
            <GstFaq />
          </div>

          <p className="mx-auto mt-10 flex max-w-3xl items-start gap-2.5 text-xs leading-relaxed text-muted-foreground">
            <Info className="mt-0.5 h-4 w-4 shrink-0" />
            {GST_DISCLAIMER}
          </p>
        </div>
      </section>

      <ClosingCta />
    </div>
  );
}
