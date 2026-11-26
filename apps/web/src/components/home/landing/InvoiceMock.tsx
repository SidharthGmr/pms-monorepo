'use client';

import { formatPrice } from '@/lib/format-price';
import { Check } from 'lucide-react';
import { useEffect, useState } from 'react';

// Tax invoices laid out the way the real print template is, so the hero shows the product
// rather than an illustration of it. Amounts are fixed and chosen to add up. Every 5s the
// cycle counter remounts the card with the next bill, replaying the whole CSS sequence
// (lines, totals, chips) on fresh data; reduced-motion visitors get one static bill.
type BillLine = { name: string; hsn: string; qty: number; rate: number; gst: number };

type Bill = {
  no: string;
  paidVia: string;
  lines: BillLine[];
  stock: { name: string; from: number; to: number };
};

const BILLS: Bill[] = [
  {
    no: 'INV/25-26/0418',
    paidVia: 'UPI',
    lines: [
      { name: 'Parle-G Gold 1kg', hsn: '1905', qty: 12, rate: 95, gst: 18 },
      { name: 'Fortune Sunflower Oil 1L', hsn: '1512', qty: 6, rate: 148, gst: 5 },
      { name: 'Surf Excel Matic 2kg', hsn: '3402', qty: 4, rate: 489, gst: 18 },
    ],
    stock: { name: 'Parle-G Gold 1kg', from: 36, to: 24 },
  },
  {
    no: 'INV/25-26/0419',
    paidVia: 'Cash',
    lines: [
      { name: 'Aashirvaad Atta 5kg', hsn: '1101', qty: 2, rate: 285, gst: 5 },
      { name: 'Red Label Tea 500g', hsn: '0902', qty: 3, rate: 310, gst: 5 },
      { name: 'Dettol Handwash 200ml', hsn: '3401', qty: 4, rate: 99, gst: 18 },
    ],
    stock: { name: 'Aashirvaad Atta 5kg', from: 18, to: 16 },
  },
  {
    no: 'INV/25-26/0420',
    paidVia: 'Card',
    lines: [
      { name: 'boAt Airdopes 131', hsn: '8518', qty: 1, rate: 1099, gst: 18 },
      { name: 'Duracell AA 4-pack', hsn: '8506', qty: 2, rate: 180, gst: 18 },
      { name: 'USB-C Cable 1m', hsn: '8544', qty: 3, rate: 149, gst: 18 },
    ],
    stock: { name: 'boAt Airdopes 131', from: 9, to: 8 },
  },
];

const REPLAY_MS = 5000;

export default function InvoiceMock() {
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => setCycle((count) => count + 1), REPLAY_MS);
    return () => clearInterval(id);
  }, []);

  const bill = BILLS[cycle % BILLS.length];
  const subtotal = bill.lines.reduce((sum, line) => sum + line.qty * line.rate, 0);
  const tax = bill.lines.reduce((sum, line) => sum + (line.qty * line.rate * line.gst) / 100, 0);
  const total = Math.round(subtotal + tax);

  return (
    <div key={cycle} className="relative mx-auto w-full max-w-md">
      <div className="overflow-hidden rounded-xl border border-border bg-card text-card-foreground shadow-[0_24px_60px_-20px_rgb(0_0_0/0.35)]">
        <div className="flex items-start justify-between border-b border-border px-5 py-4">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Tax invoice</p>
            <p className="mt-0.5 animate-fade-up font-semibold [animation-duration:400ms] motion-reduce:animate-none">{bill.no}</p>
          </div>
          <div className="text-right text-xs text-muted-foreground">
            <p className="font-medium text-foreground">Sharma General Store</p>
            <p>GSTIN 07AABCS1429B1Z2</p>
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
              <tr
                key={line.name}
                className="animate-fade-up [animation-duration:450ms] motion-reduce:animate-none"
                style={{ animationDelay: `${550 + index * 160}ms` }}
              >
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
          <div className="flex animate-fade-up justify-between text-muted-foreground [animation-delay:1050ms] [animation-duration:450ms] motion-reduce:animate-none">
            <span>Taxable value</span>
            <span className="tabular-nums">{formatPrice(subtotal)}</span>
          </div>
          <div className="flex animate-fade-up justify-between text-muted-foreground [animation-delay:1150ms] [animation-duration:450ms] motion-reduce:animate-none">
            <span>CGST + SGST</span>
            <span className="tabular-nums">{formatPrice(tax)}</span>
          </div>
          <div className="flex animate-fade-up justify-between border-t border-dashed border-border pt-2 text-sm font-semibold [animation-delay:1300ms] [animation-duration:450ms] motion-reduce:animate-none">
            <span>Total</span>
            <span className="tabular-nums">{formatPrice(total)}</span>
          </div>
          <div className="flex animate-fade-up justify-between pt-0.5 text-[11px] text-muted-foreground [animation-delay:1450ms] [animation-duration:450ms] motion-reduce:animate-none">
            <span>Paid via {bill.paidVia}</span>
            <span className="tabular-nums">{formatPrice(total)}</span>
          </div>
        </div>
      </div>

      <div className="absolute -bottom-6 -left-2 hidden animate-chip-in rounded-lg border border-border bg-card px-3.5 py-2.5 text-xs shadow-xl [animation-delay:1700ms] motion-reduce:animate-none sm:block lg:-left-6">
        <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Stock after bill</p>
        <p className="mt-0.5 font-semibold tabular-nums">
          {bill.stock.name} <span className="text-muted-foreground">{bill.stock.from}</span> <span className="text-primary">&rarr; {bill.stock.to}</span>
        </p>
      </div>

      <div className="absolute -bottom-7 right-0 hidden animate-chip-in items-center gap-2.5 rounded-lg border border-border bg-card px-3.5 py-2.5 text-xs shadow-xl [animation-delay:2050ms] motion-reduce:animate-none sm:flex">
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
