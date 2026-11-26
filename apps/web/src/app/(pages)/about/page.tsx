import GradientPanel from '@/components/common/gradient-panel';
import ClosingCta from '@/components/home/landing/ClosingCta';
import ProofStrip from '@/components/home/landing/ProofStrip';
import SectionHeader from '@/components/home/landing/SectionHeader';
import config from '@/config';
import { INDUSTRIES, PROOF } from '@/data/landing.config';
import { cn } from '@/lib/utils';
import { Check, HandCoins, ShieldCheck, Smartphone } from 'lucide-react';
import type { Metadata } from 'next';
import Image from 'next/image';

export const metadata: Metadata = {
  title: `About - ${config.appName}`,
  description: 'Why Stocklivo exists: honest billing, inventory and accounting software built for Indian shop counters.',
};

// Hero mosaic: four shop photos with caption chips, slightly offset so the row reads as a
// collage rather than a grid. Indices pick trades that photograph differently.
const MOSAIC = [0, 1, 3, 4].map((index) => INDUSTRIES[index]);

const CHAPTERS = [
  {
    no: '01',
    title: 'It started at the counter',
    body: 'The shops that keep India running still close their day with a bill book, a diary for udhaar and a late-night spreadsheet for the CA. The software that promised to replace them was built for back offices, not for a counter with a queue.',
    image: INDUSTRIES[6],
  },
  {
    no: '02',
    title: 'So we built the opposite',
    body: 'One screen a cashier can learn in a morning. A sale updates stock on its own, posts to the ledger on its own, and lands in the GST report without anyone re-typing it. The shopkeeper sees the counter; the books write themselves underneath.',
    image: INDUSTRIES[1],
  },
  {
    no: '03',
    title: 'One system, every trade',
    body: 'Today Stocklivo bills groceries, medicines, garments, hardware and everything between. Item masters, tax rates and print formats come pre-set for the trade, so a new shop prints its first GST bill the same morning it signs up.',
    image: INDUSTRIES[4],
  },
];

const VALUES = [
  {
    icon: Smartphone,
    title: 'Counter first',
    body: 'Every feature is judged at the counter with a customer waiting. If it slows the bill down, it does not ship.',
  },
  {
    icon: ShieldCheck,
    title: 'Your data, guarded',
    body: 'Each store sees only its own records, access follows roles, and backups run so a broken phone never means lost books.',
  },
  {
    icon: HandCoins,
    title: 'Priced for shops',
    body: 'A free week to try everything, then plans that cost less than a day of chai for the counter. No lock-in, no surprise invoices.',
  },
];

const BELIEFS = [
  'A bill should take seconds, at the counter, on whatever device is there.',
  'Stock and books should follow from the sale, never be a second job.',
  'The shop owns its data, and can walk away with it any day.',
];

export default function AboutPage() {
  return (
    <div className="bg-background text-foreground antialiased">
      <section className="relative isolate overflow-hidden border-b border-border py-16 lg:py-20">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-secondary/5" />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(52%_62%_at_86%_14%,hsl(var(--secondary)/0.14),transparent_72%),radial-gradient(44%_54%_at_6%_92%,hsl(var(--primary)/0.08),transparent_70%)]"
        />
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-2/5 bg-gradient-to-b from-transparent to-background" />

        <div className="container">
          <SectionHeader
            eyebrow="About Stocklivo"
            title="Built for the shops that run India"
            lead="Billing, stock and books in one screen, so the counter moves fast and the CA gets clean numbers."
          />

          <div className="mx-auto mt-12 grid max-w-4xl gap-4 sm:grid-cols-3">
            <div className="relative flex min-h-[280px] flex-col justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-primary via-primary to-secondary/60 p-7 text-primary-foreground shadow-lg shadow-primary/20 sm:min-h-0">
              <p className="text-sm font-semibold text-primary-foreground/75">Trusted by</p>
              <p className="mt-1 text-5xl font-extrabold tabular-nums tracking-tight">{PROOF[0].value}</p>
              <p className="mt-2 max-w-[12rem] text-sm text-primary-foreground/80">shops billing daily across India</p>
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 [background-image:radial-gradient(rgb(255_255_255/0.14)_1px,transparent_1px)] [background-size:14px_14px] [mask-image:radial-gradient(ellipse_at_bottom_right,black,transparent_60%)]"
              />
              <div aria-hidden className="pointer-events-none absolute -bottom-12 -right-12 h-40 w-40 rounded-full border-[14px] border-primary-foreground/10" />
            </div>

            <div className="overflow-hidden rounded-2xl border border-border shadow-md">
              <Image src={MOSAIC[0].image} alt={MOSAIC[0].alt} width={800} height={600} className="h-full min-h-[260px] w-full object-cover" />
            </div>

            <div className="flex flex-col gap-4">
              <div className="flex-1 overflow-hidden rounded-2xl border border-border shadow-md">
                <Image src={MOSAIC[3].image} alt={MOSAIC[3].alt} width={800} height={600} className="h-full min-h-[140px] w-full object-cover" />
              </div>
              <div className="flex items-center gap-4 rounded-2xl bg-gradient-to-br from-secondary to-secondary/70 p-5 text-secondary-foreground shadow-lg shadow-secondary/20">
                <p className="text-lg font-bold leading-snug">
                  Secure. Reliable.
                  <span className="block">Always with you.</span>
                </p>
                <span className="ml-auto flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border-2 border-secondary-foreground/30 bg-secondary-foreground/10">
                  <ShieldCheck className="h-8 w-8" strokeWidth={1.8} />
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="container">
          <SectionHeader eyebrow="Our story" title="It started with an observation" />

          <div className="mx-auto mt-12 max-w-5xl space-y-14 lg:space-y-20">
            {CHAPTERS.map((chapter, index) => (
              <div key={chapter.no} className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
                <div className={cn(index % 2 === 1 && 'lg:order-2')}>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-secondary">Chapter {chapter.no}</p>
                  <h3 className="mt-2 text-xl font-semibold tracking-tight text-foreground sm:text-2xl">{chapter.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{chapter.body}</p>
                </div>
                <div className={cn('overflow-hidden rounded-xl border border-border shadow-md', index % 2 === 1 && 'lg:order-1')}>
                  <Image src={chapter.image.image} alt={chapter.image.alt} width={800} height={600} className="aspect-[16/10] w-full object-cover" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ProofStrip />

      <section className="py-16 lg:py-24">
        <div className="container">
          <SectionHeader eyebrow="How we work" title="Three rules decide what ships" />
          <div className="mx-auto mt-10 grid max-w-5xl divide-y divide-border overflow-hidden rounded-xl border border-border bg-card shadow-sm lg:grid-cols-3 lg:divide-x lg:divide-y-0">
            {VALUES.map((value) => (
              <div key={value.title} className="p-6 sm:p-7">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <value.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-base font-semibold text-foreground">{value.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{value.body}</p>
              </div>
            ))}
          </div>

          <GradientPanel className="mx-auto mt-6 max-w-5xl rounded-xl border border-border p-6 shadow-sm sm:p-7">
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-secondary">What we believe</h3>
            <ul className="mt-4 grid gap-3 sm:grid-cols-3">
              {BELIEFS.map((belief) => (
                <li key={belief.slice(0, 32)} className="flex items-start gap-2.5 text-sm font-medium text-foreground">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-secondary/15 text-secondary">
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </span>
                  {belief}
                </li>
              ))}
            </ul>
          </GradientPanel>
        </div>
      </section>

      <ClosingCta />
    </div>
  );
}
