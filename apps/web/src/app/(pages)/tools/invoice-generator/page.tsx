import ClosingCta from '@/components/home/landing/ClosingCta';
import SectionHeader from '@/components/home/landing/SectionHeader';
import PageBanner from '@/components/storefront/page-banner';
import InvoiceGenerator from '@/components/tools/invoice-generator/InvoiceGenerator';
import InvoiceGeneratorFaq from '@/components/tools/invoice-generator/InvoiceGeneratorFaq';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import config from '@/config';
import {
  INVOICE_GEN_DISCLAIMER,
  INVOICE_GEN_FAQS,
  INVOICE_GEN_HANDOFF,
  INVOICE_GEN_HERO,
  INVOICE_GEN_LAYOUTS,
} from '@/data/invoice-generator.config';
import { ArrowRight, Info } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: `Free invoice generator - make a GST bill online | ${config.appName}`,
  description:
    'Make a GST invoice online for free. Fill in your business, customer and items, see the bill build live, and download the PDF - tax invoice, classic A4 or 80mm POS receipt. No sign-up.',
  alternates: { canonical: '/tools/invoice-generator/' },
};

// Public tool page, same shape as the GST calculator: the tool itself at the top because it is
// what the visitor came for, then reference material that is specific to this product - the
// three real templates and the tool/software boundary - rather than the generic how-to and
// invoice-elements filler every bill-maker page repeats. Copy lives in invoice-generator.config.
const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: INVOICE_GEN_FAQS.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: { '@type': 'Answer', text: item.a },
  })),
};

export default function Page() {
  return (
    <div className="min-h-screen bg-background text-foreground antialiased">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      <PageBanner eyebrow={INVOICE_GEN_HERO.eyebrow} title={INVOICE_GEN_HERO.title} description={INVOICE_GEN_HERO.lead} />

      <section className="border-b border-border bg-muted/40 py-10 lg:py-16">
        <div className="container">
          <InvoiceGenerator />
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="container">
          <SectionHeader
            align="left"
            eyebrow={INVOICE_GEN_LAYOUTS.eyebrow}
            title={INVOICE_GEN_LAYOUTS.title}
            lead={INVOICE_GEN_LAYOUTS.lead}
            className="max-w-2xl"
          />

          <div className="mt-10 grid gap-10 border-t border-border pt-10 sm:grid-cols-3 sm:gap-8">
            {INVOICE_GEN_LAYOUTS.items.map((layout) => (
              <div key={layout.name} className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <layout.icon aria-hidden className="h-5 w-5 shrink-0 text-secondary" />
                  <h3 className="font-semibold text-foreground">{layout.name}</h3>
                  <span className="rounded-full border border-border bg-muted/60 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                    {layout.paper}
                  </span>
                </div>
                <p className="mt-2.5 font-medium text-foreground">{layout.use}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{layout.carries}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-muted/40 py-16 lg:py-24">
        <div className="container flex flex-col gap-10 lg:flex-row lg:items-start lg:gap-16">
          <div className="min-w-0 lg:w-5/12">
            <SectionHeader align="left" eyebrow={INVOICE_GEN_HANDOFF.eyebrow} title={INVOICE_GEN_HANDOFF.title} lead={INVOICE_GEN_HANDOFF.lead} />
            <Button asChild icon={ArrowRight} className="mt-6 font-semibold">
              <Link href="/sign-up">Start free</Link>
            </Button>
          </div>

          <div className="min-w-0 overflow-hidden rounded-xl border border-border bg-card shadow-sm lg:flex-1">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  {INVOICE_GEN_HANDOFF.columns.map((column, index) => (
                    <TableHead key={column || 'what'} className={index === 0 ? 'w-36 text-xs font-bold uppercase tracking-wider' : 'text-xs font-bold uppercase tracking-wider'}>
                      {column}
                    </TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {INVOICE_GEN_HANDOFF.rows.map((row) => (
                  <TableRow key={row.what} className="hover:bg-muted/40">
                    <TableCell className="py-3.5 font-medium text-foreground">{row.what}</TableCell>
                    <TableCell className="py-3.5 text-sm text-muted-foreground">{row.here}</TableCell>
                    <TableCell className="py-3.5 text-sm font-medium text-foreground">{row.there}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="container">
          <SectionHeader
            align="left"
            eyebrow="Questions"
            title="Billing with this tool, answered plainly"
            lead="The things that actually come up: where the data goes, inclusive prices, numbering, and what the thermal slip can print."
            className="max-w-2xl"
          />
          <div className="mt-10">
            <InvoiceGeneratorFaq />
          </div>

          <p className="mx-auto mt-10 flex max-w-3xl items-start gap-2.5 text-xs leading-relaxed text-muted-foreground">
            <Info className="mt-0.5 h-4 w-4 shrink-0" />
            {INVOICE_GEN_DISCLAIMER}
          </p>
        </div>
      </section>

      <ClosingCta />
    </div>
  );
}
