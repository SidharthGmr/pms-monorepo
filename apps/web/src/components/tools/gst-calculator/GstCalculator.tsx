'use client';

import { CurrencyInput } from '@/components/common/currency-input';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { formatPrice } from '@/lib/format-price';
import { cn } from '@/lib/utils';
import { ArrowRight, Calculator, Check, Copy, RotateCcw } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

// The whole tool. Arithmetic is deliberately local - nothing is posted anywhere - so the page
// can promise that and mean it. Two independent switches drive the result: `inclusive` decides
// whether the amount typed already carries the tax, and `interState` decides whether the tax
// prints as one IGST line or as a CGST/SGST pair, which is exactly how an invoice has to read.
const SLABS = [0, 5, 12, 18, 28, 40];
const RETIRED = [12, 28];

const round2 = (value: number) => Math.round((value + Number.EPSILON) * 100) / 100;

/** 18 -> "18%", 2.5 -> "2.5%" - never "2.50%" on a rate line. */
const formatRate = (value: number) => `${Number(value.toFixed(2))}%`;

export default function GstCalculator() {
  const [amount, setAmount] = useState<number | ''>(1000);
  const [rate, setRate] = useState('18');
  const [inclusive, setInclusive] = useState(false);
  const [interState, setInterState] = useState(false);
  const [copied, setCopied] = useState(false);

  const parsedRate = Number(rate);
  const safeRate = Number.isFinite(parsedRate) && parsedRate >= 0 ? Math.min(parsedRate, 1000) : 0;
  const entered = typeof amount === 'number' ? amount : 0;

  const taxable = inclusive ? (entered * 100) / (100 + safeRate) : entered;
  const gst = inclusive ? entered - taxable : (entered * safeRate) / 100;
  const total = taxable + gst;
  const half = safeRate / 2;

  const splitRows = interState
    ? [{ label: 'IGST', rate: safeRate, value: gst }]
    : [
        { label: 'CGST', rate: half, value: gst / 2 },
        { label: 'SGST', rate: half, value: gst / 2 },
      ];

  const reset = () => {
    setAmount(1000);
    setRate('18');
    setInclusive(false);
    setInterState(false);
  };

  const copyBreakdown = async () => {
    const lines = [
      `Taxable value: ${formatPrice(round2(taxable))}`,
      ...splitRows.map((row) => `${row.label} @ ${formatRate(row.rate)}: ${formatPrice(round2(row.value))}`),
      `Total GST: ${formatPrice(round2(gst))}`,
      `Total amount: ${formatPrice(round2(total))}`,
    ];
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  // Highlighted as the page's main object: a solid navy bg-primary panel with a faint dot
  // texture carries the masthead, and the tool itself is a white card set into it.
  return (
    <div id="calculator" className="relative scroll-mt-24 overflow-hidden rounded-2xl bg-primary p-4 shadow-xl shadow-primary/25 sm:p-5">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 [background-image:radial-gradient(hsl(var(--primary-foreground)/0.12)_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_80%)]"
      />
      <div className="relative flex items-center justify-between gap-4 px-1 pb-3.5 text-primary-foreground">
        <p className="flex items-center gap-2 text-sm font-semibold">
          <Calculator aria-hidden className="h-4 w-4 text-secondary" />
          Calculate GST
        </p>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          icon={RotateCcw}
          iconPlacement="left"
          onClick={reset}
          className="h-8 text-primary-foreground/75 hover:bg-primary-foreground/10 hover:text-primary-foreground"
        >
          Reset
        </Button>
      </div>

      <div className="relative overflow-hidden rounded-xl bg-card shadow-lg">
        <div className="space-y-5 p-5 sm:p-6">
          <Segmented
            label="The amount I have is"
            options={[
              { value: 'exclusive', label: 'Before GST' },
              { value: 'inclusive', label: 'GST included' },
            ]}
            value={inclusive ? 'inclusive' : 'exclusive'}
            onChange={(value) => setInclusive(value === 'inclusive')}
          />

          <div className="space-y-2">
            <Label htmlFor="gst-amount">{inclusive ? 'Total amount, tax included' : 'Amount before tax'}</Label>
            <CurrencyInput id="gst-amount" value={amount} onChange={setAmount} className="h-12 text-lg font-semibold tabular-nums" />
          </div>

          <div className="space-y-2">
            <div className="flex items-end justify-between gap-3">
              <Label htmlFor="gst-rate">GST rate</Label>
              <div className="flex items-center gap-1.5">
                <Input
                  id="gst-rate"
                  type="number"
                  min={0}
                  max={1000}
                  step="0.01"
                  inputMode="decimal"
                  value={rate}
                  onChange={(event) => setRate(event.target.value)}
                  className="h-8 w-20 text-right text-sm font-semibold tabular-nums"
                />
                <span className="text-sm font-semibold text-muted-foreground">%</span>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {SLABS.map((slab) => {
                const active = safeRate === slab && rate !== '';
                return (
                  <Button
                    key={slab}
                    type="button"
                    size="sm"
                    variant={active ? 'default' : 'outline'}
                    onClick={() => setRate(String(slab))}
                    className={cn('min-w-[62px] font-semibold tabular-nums', !active && RETIRED.includes(slab) && 'text-muted-foreground')}
                  >
                    {slab}%
                  </Button>
                );
              })}
            </div>
            <p className="text-xs text-muted-foreground">
              12% and 28% were withdrawn on 22 September 2025 - keep them for re-issuing an older invoice.
            </p>
          </div>

          <Segmented
            label="Where is the buyer"
            options={[
              { value: 'intra', label: 'Same state' },
              { value: 'inter', label: 'Other state' },
            ]}
            value={interState ? 'inter' : 'intra'}
            onChange={(value) => setInterState(value === 'inter')}
          />
        </div>

        <div className="border-t border-border bg-muted/40 px-5 py-5 sm:px-6">
          <dl className="space-y-0 text-sm">
            <Row label="Taxable value" value={taxable} />
            {splitRows.map((row) => (
              <Row key={row.label} label={`${row.label} @ ${formatRate(row.rate)}`} value={row.value} muted />
            ))}
            <Row label="Total GST" value={gst} />
            <div className="mt-3 flex items-baseline justify-between gap-4 rounded-lg bg-primary px-4 py-3.5 text-primary-foreground">
              <dt className="text-sm font-medium">{inclusive ? 'Amount paid' : 'Total payable'}</dt>
              <dd className="text-2xl font-bold tabular-nums">{formatPrice(round2(total))}</dd>
            </div>
          </dl>

          <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
            <Button type="button" variant="outline" icon={copied ? Check : Copy} iconPlacement="left" onClick={copyBreakdown} className="sm:flex-1">
              {copied ? 'Copied' : 'Copy breakdown'}
            </Button>
            <Button asChild icon={ArrowRight} className="sm:flex-1">
              <Link href="/sign-up">Bill it in Stocklivo</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Row({ label, value, muted }: { label: string; value: number; muted?: boolean }) {
  return (
    <div className={cn('flex items-baseline justify-between gap-4 border-b border-border/60 py-2.5 last:border-b-0', muted && 'pl-4')}>
      <dt className={muted ? 'text-muted-foreground' : 'font-medium text-foreground'}>{label}</dt>
      <dd className={cn('tabular-nums', muted ? 'text-muted-foreground' : 'font-semibold text-foreground')}>{formatPrice(round2(value))}</dd>
    </div>
  );
}

function Segmented({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: ReadonlyArray<{ value: string; label: string }>;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="space-y-2">
      <p className="text-sm font-medium text-foreground">{label}</p>
      <div role="group" aria-label={label} className="grid grid-cols-2 gap-1 rounded-lg border border-border bg-background p-1">
        {options.map((option) => {
          const active = option.value === value;
          return (
            <Button
              key={option.value}
              type="button"
              size="sm"
              variant={active ? 'default' : 'ghost'}
              aria-pressed={active}
              onClick={() => onChange(option.value)}
              className={cn('font-semibold', !active && 'text-muted-foreground')}
            >
              {option.label}
            </Button>
          );
        })}
      </div>
    </div>
  );
}
