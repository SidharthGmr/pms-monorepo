'use client';

import { formatPrice } from '@/lib/format-price';
import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';
import { useEffect, useState } from 'react';

// Three tax invoices in an overlapping stack, laid out the way the real print template is,
// so the hero shows the product rather than an illustration of it. Every 5s the front card
// shuffles to the back and the next bill slides forward (whole-card transition, not row
// animation). Amounts are fixed and chosen to add up; reduced-motion visitors get a static
// stack and no cycling.
type BillLine = { name: string; hsn: string; qty: number; rate: number; gst: number };

type Bill = {
  no: string;
  store: string;
  gstin: string;
  paidVia: string;
  lines: BillLine[];
  stock: { name: string; from: number; to: number };
};

const BILLS: Bill[] = [
  {
    no: 'INV/25-26/0418',
    store: 'Sharma General Store',
    gstin: '07AABCS1429B1Z2',
    paidVia: 'UPI',
    lines: [
      { name: 'Parle-G Gold 1kg', hsn: '1905', qty: 12, rate: 95, gst: 18 },
      { name: 'Fortune Sunflower Oil 1L', hsn: '1512', qty: 6, rate: 148, gst: 5 },
      { name: 'Surf Excel Matic 2kg', hsn: '3402', qty: 4, rate: 489, gst: 18 },
    ],
    stock: { name: 'Parle-G Gold 1kg', from: 36, to: 24 },
  },
  {
    no: 'INV/25-26/0733',
    store: 'Jeevan Medical Hall',
    gstin: '09AKJPM4521C1Z8',
    paidVia: 'Cash',
    lines: [
      { name: 'Dolo 650 (strip of 15)', hsn: '3004', qty: 4, rate: 32, gst: 12 },
      { name: 'ORS Sachet 21g', hsn: '3004', qty: 6, rate: 22, gst: 12 },
      { name: 'Digital Thermometer', hsn: '9025', qty: 1, rate: 249, gst: 18 },
    ],
    stock: { name: 'Dolo 650 (strip of 15)', from: 42, to: 38 },
  },
  {
    no: 'INV/25-26/0215',
    store: 'Verma Electronics',
    gstin: '06AAVFV8317D1Z5',
    paidVia: 'Card',
    lines: [
      { name: 'boAt Airdopes 131', hsn: '8518', qty: 1, rate: 1099, gst: 18 },
      { name: 'Duracell AA 4-pack', hsn: '8506', qty: 2, rate: 180, gst: 18 },
      { name: 'USB-C Cable 1m', hsn: '8544', qty: 3, rate: 149, gst: 18 },
    ],
    stock: { name: 'boAt Airdopes 131', from: 9, to: 8 },
  },
  {
    no: 'INV/25-26/0547',
    store: 'Style Hub Garments',
    gstin: '08ABCPG6294E1Z3',
    paidVia: 'UPI',
    lines: [
      { name: "Men's Cotton Shirt", hsn: '6205', qty: 2, rate: 799, gst: 5 },
      { name: 'Denim Jeans', hsn: '6203', qty: 1, rate: 1299, gst: 12 },
      { name: 'Cotton Socks 3-pack', hsn: '6115', qty: 2, rate: 199, gst: 5 },
    ],
    stock: { name: "Men's Cotton Shirt", from: 14, to: 12 },
  },
  {
    no: 'INV/25-26/0962',
    store: 'Bharat Hardware Mart',
    gstin: '03AAHFB2176F1Z9',
    paidVia: 'Cash',
    lines: [
      { name: 'PVC Pipe 1in x 3m', hsn: '3917', qty: 4, rate: 185, gst: 18 },
      { name: 'Door Hinge 4in (pair)', hsn: '8302', qty: 6, rate: 95, gst: 18 },
      { name: 'Wall Paint 1L', hsn: '3208', qty: 2, rate: 425, gst: 18 },
    ],
    stock: { name: 'PVC Pipe 1in x 3m', from: 30, to: 26 },
  },
];

const REPLAY_MS = 5000;

// Depth 0 is the front card; 1 and 2 peek out behind it, offset toward the top right.
// Anything deeper waits invisible at the back of the stack until its turn comes around.
const HIDDEN_DEPTH = 'z-0 translate-x-8 -translate-y-8 rotate-[4deg] scale-[0.93] opacity-0';
const DEPTH_CLASSES = [
  'z-30 translate-x-0 translate-y-0 rotate-0 scale-100 opacity-100',
  'z-20 translate-x-4 -translate-y-4 rotate-[2deg] scale-[0.965] opacity-70',
  'z-10 translate-x-8 -translate-y-8 rotate-[4deg] scale-[0.93] opacity-40',
];

// `active` replays the ring-up inside the front card: rows, then totals, staggered to begin
// once the 700ms stack shuffle has settled. Back cards render static.
function BillCard({ bill, active }: { bill: Bill; active: boolean }) {
  const subtotal = bill.lines.reduce((sum, line) => sum + line.qty * line.rate, 0);
  const tax = bill.lines.reduce((sum, line) => sum + (line.qty * line.rate * line.gst) / 100, 0);
  const total = Math.round(subtotal + tax);
  const row = (delay: number) => (active ? { className: 'animate-fade-up [animation-duration:400ms] motion-reduce:animate-none', style: { animationDelay: `${delay}ms` } } : {});

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card text-card-foreground shadow-[0_24px_60px_-20px_rgb(0_0_0/0.35)]">
      <div className="flex items-start justify-between border-b border-border px-5 py-4">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Tax invoice</p>
          <p className="mt-0.5 font-semibold">{bill.no}</p>
        </div>
        <div className="text-right text-xs text-muted-foreground">
          <p className="font-medium text-foreground">{bill.store}</p>
          <p>GSTIN {bill.gstin}</p>
          <p>26 Nov 2026</p>
        </div>
      </div>

      <table className="w-full text-xs">
        <thead>
          <tr className="bg-muted/60 text-left text-[10px] uppercase tracking-wider text-muted-foreground">
            <th className="px-5 py-2 font-medium">Item</th>
            <th className="py-2 font-medium">HSN</th>
            <th className="py-2 text-right font-medium">Qty</th>
            <th className="py-2 text-right font-medium">GST</th>
            <th className="px-5 py-2 text-right font-medium">Amount</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {bill.lines.map((line, index) => (
            <tr key={line.name} {...row(750 + index * 150)}>
              <td className="px-5 py-2.5 font-medium">{line.name}</td>
              <td className="py-2.5 tabular-nums text-muted-foreground">{line.hsn}</td>
              <td className="py-2.5 text-right tabular-nums">{line.qty}</td>
              <td className="py-2.5 text-right tabular-nums text-muted-foreground">{line.gst}%</td>
              <td className="px-5 py-2.5 text-right tabular-nums">{formatPrice(line.qty * line.rate)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="space-y-1 border-t border-border px-5 py-3 text-xs">
        <div {...row(1250)} className={cn('flex justify-between text-muted-foreground', row(0).className)} style={row(1250).style}>
          <span>Taxable value</span>
          <span className="tabular-nums">{formatPrice(subtotal)}</span>
        </div>
        <div {...row(1350)} className={cn('flex justify-between text-muted-foreground', row(0).className)} style={row(1350).style}>
          <span>CGST + SGST</span>
          <span className="tabular-nums">{formatPrice(tax)}</span>
        </div>
        <div
          {...row(1500)}
          className={cn('flex justify-between border-t border-dashed border-border pt-2 text-sm font-semibold', row(0).className)}
          style={row(1500).style}
        >
          <span>Total</span>
          <span className="tabular-nums">{formatPrice(total)}</span>
        </div>
        <div {...row(1650)} className={cn('flex justify-between pt-0.5 text-[11px] text-muted-foreground', row(0).className)} style={row(1650).style}>
          <span>Paid via {bill.paidVia}</span>
          <span className="tabular-nums">{formatPrice(total)}</span>
        </div>
      </div>
    </div>
  );
}

export default function InvoiceMock() {
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => setCycle((count) => count + 1), REPLAY_MS);
    return () => clearInterval(id);
  }, []);

  const front = BILLS[cycle % BILLS.length];

  return (
    <div className="relative mx-auto w-full max-w-md">
      <div className="grid [grid-template-areas:'stack']">
        {BILLS.map((bill, index) => {
          const depth = (index - cycle) % BILLS.length;
          const position = depth < 0 ? depth + BILLS.length : depth;
          return (
            <div
              key={bill.no}
              aria-hidden={position !== 0}
              className={cn(
                'origin-top-right transition-all duration-700 ease-out [grid-area:stack] motion-reduce:transition-none',
                DEPTH_CLASSES[position] ?? HIDDEN_DEPTH
              )}
            >
              <BillCard key={position === 0 ? `active-${cycle}` : bill.no} bill={bill} active={position === 0} />
            </div>
          );
        })}
      </div>

      <div
        key={`${front.no}-stock`}
        className="absolute -bottom-6 -left-2 z-40 hidden animate-chip-in rounded-lg border border-border bg-card px-3.5 py-2.5 text-xs shadow-xl [animation-delay:1850ms] motion-reduce:animate-none sm:block lg:-left-6"
      >
        <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Stock after bill</p>
        <p className="mt-0.5 font-semibold tabular-nums">
          {front.stock.name} <span className="text-muted-foreground">{front.stock.from}</span>{' '}
          <span className="text-primary">&rarr; {front.stock.to}</span>
        </p>
      </div>

      <div
        key={`${front.no}-ledger`}
        className="absolute -bottom-7 right-0 z-40 hidden animate-chip-in items-center gap-2.5 rounded-lg border border-border bg-card px-3.5 py-2.5 text-xs shadow-xl [animation-delay:2150ms] motion-reduce:animate-none sm:flex"
      >
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-success text-success-foreground">
          <Check className="h-3.5 w-3.5" />
        </span>
        <span>
          <span className="font-semibold">Posted to ledger</span>
          <span className="block text-muted-foreground">Sales A/c, Output GST</span>
        </span>
      </div>
    </div>
  );
}
