'use client';

import { downloadTemplateBill, templateBillBlobUrl } from '@/components/features/orders/template-bill';
import ClassicTemplate from '@/components/features/settings/invoice-templates/classic';
import ReceiptTemplate from '@/components/features/settings/invoice-templates/receipt';
import type { InvoiceTemplateProps, SampleInvoice } from '@/components/features/settings/invoice-templates/sample-data';
import TaxTemplate from '@/components/features/settings/invoice-templates/tax';
import { CurrencyInput } from '@/components/common/currency-input';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { INVOICE_GEN_HERO } from '@/data/invoice-generator.config';
import { cn } from '@/lib/utils';
import { INVOICE_TEMPLATE_META } from '@pms/types';
import { format } from 'date-fns';
import { Check, Download, ExternalLink, FileText, ImageIcon, Plus, ReceiptIndianRupee, ReceiptText, Trash2, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

// The whole tool. Everything runs client-side - the form state becomes a SampleInvoice, the
// product's real templates render it live, and the same bill pipeline the admin uses turns it
// into a PDF on the visitor's device. Nothing typed here is posted anywhere, which is the
// page's core promise. Empty display-critical fields fall back to friendly placeholders so a
// half-filled form still previews as a complete bill.
const TEMPLATES = [
  { key: 'tax', label: 'Tax Invoice', icon: ReceiptIndianRupee, component: TaxTemplate as React.ComponentType<InvoiceTemplateProps> },
  { key: 'classic', label: 'Classic', icon: FileText, component: ClassicTemplate as React.ComponentType<InvoiceTemplateProps> },
  { key: 'receipt', label: 'POS Receipt', icon: ReceiptText, component: ReceiptTemplate as React.ComponentType<InvoiceTemplateProps> },
] as const;

const SLABS = [0, 5, 12, 18, 28, 40];
const PAYMENT_METHODS = ['Cash', 'UPI', 'Card', 'Bank'];

type TemplateKey = (typeof TEMPLATES)[number]['key'];

type ItemRow = { id: number; name: string; hsn: string; quantity: number | ''; price: number | '' };

type Party = { name: string; gstin: string; phone: string; email: string; address: string };

const EMPTY_PARTY: Party = { name: '', gstin: '', phone: '', email: '', address: '' };

export default function InvoiceGenerator() {
  const [templateKey, setTemplateKey] = useState<TemplateKey>('tax');
  const [business, setBusiness] = useState<Party>(EMPTY_PARTY);
  const [customer, setCustomer] = useState<Party>(EMPTY_PARTY);
  const [logoUrl, setLogoUrl] = useState('');
  const [number, setNumber] = useState('INV-001');
  const [issuedDate, setIssuedDate] = useState('');
  const [payMethod, setPayMethod] = useState('Cash');
  const [items, setItems] = useState<ItemRow[]>([{ id: 1, name: '', hsn: '', quantity: 1, price: '' }]);
  const [rate, setRate] = useState('18');
  const [inclusive, setInclusive] = useState(false);
  const [interState, setInterState] = useState(false);
  const [discount, setDiscount] = useState<number | ''>('');
  const [shipping, setShipping] = useState<number | ''>('');
  const [received, setReceived] = useState<number | ''>('');
  const [notes, setNotes] = useState('Thank you for your business!');
  const [busy, setBusy] = useState<'download' | 'preview' | null>(null);
  const [mounted, setMounted] = useState(false);
  const nextItemId = useRef(2);
  const issuedTime = useRef('10:00:00');

  // Today's date and the current time are set after mount - the page is statically rendered,
  // so baking new Date() into the first render would mismatch the build-time HTML.
  useEffect(() => {
    setIssuedDate(format(new Date(), 'yyyy-MM-dd'));
    issuedTime.current = format(new Date(), 'HH:mm:ss');
    setMounted(true);
  }, []);

  const activeIndex = Math.max(
    0,
    TEMPLATES.findIndex((item) => item.key === templateKey)
  );
  const meta = INVOICE_TEMPLATE_META.find((entry) => entry.key === templateKey);
  const sheetWidth = meta?.width ?? 794;
  const parsedRate = Number(rate);
  const safeRate = Number.isFinite(parsedRate) && parsedRate >= 0 ? Math.min(parsedRate, 1000) : 0;

  const updateItem = (id: number, patch: Partial<ItemRow>) => setItems((rows) => rows.map((row) => (row.id === id ? { ...row, ...patch } : row)));
  const addItem = () => setItems((rows) => [...rows, { id: nextItemId.current++, name: '', hsn: '', quantity: 1, price: '' }]);
  const removeItem = (id: number) => setItems((rows) => (rows.length > 1 ? rows.filter((row) => row.id !== id) : rows));

  const pickLogo = (file: File | null) => {
    if (logoUrl) URL.revokeObjectURL(logoUrl);
    setLogoUrl(file ? URL.createObjectURL(file) : '');
  };

  const buildInvoice = (): SampleInvoice => {
    const grandBeforeTax = items.reduce((sum, row) => sum + Number(row.quantity || 0) * Number(row.price || 0), 0);
    const invoiceItems = items.map((row, index) => {
      const gross = Number(row.quantity || 0) * Number(row.price || 0);
      const lineTax = inclusive ? gross - (gross * 100) / (100 + safeRate) : (gross * safeRate) / 100;
      return {
        name: row.name.trim() || `Item ${index + 1}`,
        hsn: row.hsn.trim() || undefined,
        quantity: Number(row.quantity || 0),
        unitPrice: Number(row.price || 0),
        tax: Math.round(lineTax * 100) / 100 || undefined,
      };
    });
    const grandTotalGuess = grandBeforeTax - Number(discount || 0) + (inclusive ? 0 : (grandBeforeTax - Number(discount || 0)) * (safeRate / 100));
    const paid = Number(received || 0);

    return {
      number: number.trim() || 'INV-001',
      status: 'CONFIRMED',
      issuedAt: issuedDate ? new Date(`${issuedDate}T${issuedTime.current}`) : new Date(),
      store: {
        name: business.name.trim() || 'Your Business',
        code: '',
        address: business.address.trim(),
        phone: business.phone.trim(),
        email: business.email.trim(),
        gstin: business.gstin.trim() || undefined,
      },
      customer: {
        name: customer.name.trim() || 'Walk-in customer',
        address: customer.address.trim(),
        phone: customer.phone.trim(),
        email: customer.email.trim(),
        gstin: customer.gstin.trim() || undefined,
      },
      isInterState: interState,
      items: invoiceItems,
      discount: Number(discount || 0),
      taxRate: safeRate / 100,
      taxIncluded: inclusive || undefined,
      shipping: Number(shipping || 0),
      received: paid,
      payment: { method: payMethod, status: paid <= 0 ? 'Due' : paid >= grandTotalGuess ? 'Paid' : 'Part-paid' },
      notes: notes.trim(),
    };
  };

  const pdfOptions = () => ({ template: TEMPLATES[activeIndex].component, width: sheetWidth });
  const fileName = () => `${number.trim().replace(/[^\w-]+/g, '-') || 'invoice'}.pdf`;

  const downloadPdf = async () => {
    setBusy('download');
    try {
      await downloadTemplateBill(buildInvoice(), logoUrl || undefined, fileName(), pdfOptions());
    } finally {
      setBusy(null);
    }
  };

  // The tab must open synchronously inside the click or popup blockers eat it; the blob URL
  // lands in it once the PDF has rendered.
  const openPdf = async () => {
    setBusy('preview');
    const tab = window.open('', '_blank');
    try {
      const url = await templateBillBlobUrl(buildInvoice(), logoUrl || undefined, pdfOptions());
      if (tab) tab.location.href = url;
      else window.open(url, '_blank');
    } catch {
      tab?.close();
    } finally {
      setBusy(null);
    }
  };

  const ActiveTemplate = TEMPLATES[activeIndex].component;

  return (
    <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:gap-12">
      <div className="min-w-0 space-y-5 lg:w-5/12">
        <FormBlock title="Your business">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Business name" id="biz-name">
              <Input id="biz-name" value={business.name} onChange={(e) => setBusiness({ ...business, name: e.target.value })} placeholder="Prime Mart" />
            </Field>
            <Field label="GSTIN (optional)" id="biz-gstin">
              <Input
                id="biz-gstin"
                value={business.gstin}
                onChange={(e) => setBusiness({ ...business, gstin: e.target.value.toUpperCase() })}
                placeholder="29ABCDE1234F1Z5"
              />
            </Field>
            <Field label="Phone" id="biz-phone">
              <Input id="biz-phone" value={business.phone} onChange={(e) => setBusiness({ ...business, phone: e.target.value })} placeholder="+91 98450 12345" />
            </Field>
            <Field label="Email" id="biz-email">
              <Input id="biz-email" type="email" value={business.email} onChange={(e) => setBusiness({ ...business, email: e.target.value })} placeholder="billing@shop.in" />
            </Field>
          </div>
          <Field label="Address" id="biz-address">
            <Textarea
              id="biz-address"
              rows={2}
              value={business.address}
              onChange={(e) => setBusiness({ ...business, address: e.target.value })}
              placeholder="12 MG Road, Indiranagar, Bengaluru 560038"
            />
          </Field>
          <Field label="Logo (optional, prints on the A4 layouts)" id="biz-logo">
            <div className="flex items-center gap-3">
              {logoUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={logoUrl} alt="Your logo" className="h-10 w-10 shrink-0 rounded-md border border-border bg-background object-contain p-0.5" />
              ) : (
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-dashed border-border text-muted-foreground">
                  <ImageIcon className="h-4 w-4" />
                </span>
              )}
              <Input id="biz-logo" type="file" accept="image/png,image/jpeg" onChange={(e) => pickLogo(e.target.files?.[0] ?? null)} className="flex-1" />
              {logoUrl && (
                <Button type="button" variant="ghost" size="icon" title="Remove logo" onClick={() => pickLogo(null)}>
                  <X className="h-4 w-4" />
                </Button>
              )}
            </div>
          </Field>
        </FormBlock>

        <FormBlock title="Bill to">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Customer name" id="cust-name">
              <Input id="cust-name" value={customer.name} onChange={(e) => setCustomer({ ...customer, name: e.target.value })} placeholder="Aarav Sharma" />
            </Field>
            <Field label="GSTIN (optional)" id="cust-gstin">
              <Input
                id="cust-gstin"
                value={customer.gstin}
                onChange={(e) => setCustomer({ ...customer, gstin: e.target.value.toUpperCase() })}
                placeholder="27ABCDE1234F1Z5"
              />
            </Field>
            <Field label="Phone" id="cust-phone">
              <Input id="cust-phone" value={customer.phone} onChange={(e) => setCustomer({ ...customer, phone: e.target.value })} placeholder="+91 99720 44556" />
            </Field>
            <Field label="Email" id="cust-email">
              <Input id="cust-email" type="email" value={customer.email} onChange={(e) => setCustomer({ ...customer, email: e.target.value })} placeholder="aarav@example.com" />
            </Field>
          </div>
          <Field label="Address" id="cust-address">
            <Textarea
              id="cust-address"
              rows={2}
              value={customer.address}
              onChange={(e) => setCustomer({ ...customer, address: e.target.value })}
              placeholder="48 Lake View Residency, HSR Layout, Bengaluru 560102"
            />
          </Field>
        </FormBlock>

        <FormBlock title="Invoice details">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Invoice number" id="inv-number">
              <Input id="inv-number" value={number} onChange={(e) => setNumber(e.target.value)} />
            </Field>
            <Field label="Invoice date" id="inv-date">
              <Input id="inv-date" type="date" value={issuedDate} onChange={(e) => setIssuedDate(e.target.value)} />
            </Field>
          </div>
          <Segmented label="Payment method" options={PAYMENT_METHODS} value={payMethod} onChange={setPayMethod} />
        </FormBlock>

        <FormBlock
          title="Items"
          action={
            <Button type="button" variant="ghost" size="sm" icon={Plus} iconPlacement="left" onClick={addItem} className="h-7">
              Add item
            </Button>
          }
        >
          <div className="space-y-3">
            {items.map((row, index) => (
              <div key={row.id} className="grid grid-cols-12 items-end gap-2">
                <Field label={index === 0 ? 'Item name' : undefined} id={`item-name-${row.id}`} className="col-span-12 sm:col-span-5">
                  <Input id={`item-name-${row.id}`} value={row.name} onChange={(e) => updateItem(row.id, { name: e.target.value })} placeholder={`Item ${index + 1}`} />
                </Field>
                <Field label={index === 0 ? 'HSN/SAC' : undefined} id={`item-hsn-${row.id}`} className="col-span-3 sm:col-span-2">
                  <Input id={`item-hsn-${row.id}`} value={row.hsn} onChange={(e) => updateItem(row.id, { hsn: e.target.value })} placeholder="8471" />
                </Field>
                <Field label={index === 0 ? 'Qty' : undefined} id={`item-qty-${row.id}`} className="col-span-3 sm:col-span-2">
                  <Input
                    id={`item-qty-${row.id}`}
                    type="number"
                    min={0}
                    inputMode="numeric"
                    value={row.quantity}
                    onChange={(e) => updateItem(row.id, { quantity: e.target.value === '' ? '' : Math.max(0, Number(e.target.value)) })}
                  />
                </Field>
                <Field label={index === 0 ? 'Price' : undefined} id={`item-price-${row.id}`} className="col-span-4 sm:col-span-2">
                  <CurrencyInput id={`item-price-${row.id}`} value={row.price} onChange={(value) => updateItem(row.id, { price: value })} />
                </Field>
                <div className="col-span-2 sm:col-span-1">
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    title="Remove item"
                    onClick={() => removeItem(row.id)}
                    disabled={items.length === 1}
                    className="text-muted-foreground hover:text-destructive"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </FormBlock>

        <FormBlock title="Tax">
          <Segmented
            label="The prices I entered are"
            options={['Before GST', 'GST included']}
            value={inclusive ? 'GST included' : 'Before GST'}
            onChange={(value) => setInclusive(value === 'GST included')}
          />
          <div className="space-y-2">
            <div className="flex items-end justify-between gap-3">
              <Label htmlFor="gen-rate">GST rate</Label>
              <div className="flex items-center gap-1.5">
                <Input
                  id="gen-rate"
                  type="number"
                  min={0}
                  max={1000}
                  step="0.01"
                  inputMode="decimal"
                  value={rate}
                  onChange={(e) => setRate(e.target.value)}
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
                    className="min-w-[56px] font-semibold tabular-nums"
                  >
                    {slab}%
                  </Button>
                );
              })}
            </div>
          </div>
          <Segmented
            label="Where is the buyer"
            options={['Same state', 'Other state']}
            value={interState ? 'Other state' : 'Same state'}
            onChange={(value) => setInterState(value === 'Other state')}
          />
        </FormBlock>

        <FormBlock title="Totals & notes">
          <div className="grid gap-4 sm:grid-cols-3">
            <Field label="Discount" id="gen-discount">
              <CurrencyInput id="gen-discount" value={discount} onChange={setDiscount} />
            </Field>
            <Field label="Shipping & fees" id="gen-shipping">
              <CurrencyInput id="gen-shipping" value={shipping} onChange={setShipping} />
            </Field>
            <Field label="Amount received" id="gen-received">
              <CurrencyInput id="gen-received" value={received} onChange={setReceived} />
            </Field>
          </div>
          <Field label="Notes" id="gen-notes">
            <Textarea id="gen-notes" rows={2} value={notes} onChange={(e) => setNotes(e.target.value)} />
          </Field>
        </FormBlock>
      </div>

      <div className="min-w-0 lg:sticky lg:top-24 lg:flex-1">
        <div role="tablist" aria-label="Invoice layout" className="flex flex-wrap justify-center gap-2">
          {TEMPLATES.map((item) => {
            const selected = item.key === templateKey;
            return (
              <button
                key={item.key}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setTemplateKey(item.key)}
                className={cn(
                  'flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors',
                  selected
                    ? 'border-primary bg-primary text-primary-foreground shadow-md shadow-primary/20'
                    : 'border-border bg-card text-muted-foreground hover:border-primary/30 hover:text-foreground'
                )}
              >
                <item.icon className="h-4 w-4 shrink-0" />
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="relative mt-4 overflow-hidden rounded-2xl bg-primary p-3 shadow-xl shadow-primary/25 sm:p-5">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 [background-image:radial-gradient(hsl(var(--primary-foreground)/0.12)_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_80%)]"
          />
          <div className="relative">
            {mounted ? (
              <ScaledSheet width={sheetWidth}>
                <ActiveTemplate invoice={buildInvoice()} logoUrl={logoUrl || undefined} />
              </ScaledSheet>
            ) : (
              <div className="flex h-96 items-center justify-center text-sm text-primary-foreground/70">Loading preview…</div>
            )}
          </div>
        </div>

        <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
          <Button type="button" icon={Download} iconPlacement="left" loading={busy === 'download'} disabled={busy !== null} onClick={() => void downloadPdf()}>
            Download PDF
          </Button>
          <Button type="button" variant="outline" icon={ExternalLink} iconPlacement="left" loading={busy === 'preview'} disabled={busy !== null} onClick={() => void openPdf()}>
            Open in new tab
          </Button>
        </div>

        <ul className="mx-auto mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
          {INVOICE_GEN_HERO.points.map((point) => (
            <li key={point} className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
              <Check className="h-3.5 w-3.5 shrink-0 text-secondary" strokeWidth={3} />
              {point}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

// A titled card the form sections share, with an optional action in the header row.
function FormBlock({ title, action, children }: { title: string; action?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
      <div className="flex items-center justify-between gap-3 border-b border-border bg-muted/40 px-4 py-2">
        <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">{title}</h3>
        {action}
      </div>
      <div className="space-y-4 p-4 sm:p-5">{children}</div>
    </section>
  );
}

function Field({ label, id, className, children }: { label?: string; id: string; className?: string; children: React.ReactNode }) {
  return (
    <div className={cn('space-y-2', className)}>
      {label && <Label htmlFor={id}>{label}</Label>}
      {children}
    </div>
  );
}

function Segmented({ label, options, value, onChange }: { label: string; options: readonly string[]; value: string; onChange: (value: string) => void }) {
  return (
    <div className="space-y-2">
      <p className="text-sm font-medium text-foreground">{label}</p>
      <div role="group" aria-label={label} className={cn('grid gap-1 rounded-lg border border-border bg-background p-1', options.length === 2 ? 'grid-cols-2' : 'grid-cols-4')}>
        {options.map((option) => {
          const active = option === value;
          return (
            <Button
              key={option}
              type="button"
              size="sm"
              variant={active ? 'default' : 'ghost'}
              aria-pressed={active}
              onClick={() => onChange(option)}
              className={cn('font-semibold', !active && 'text-muted-foreground')}
            >
              {option}
            </Button>
          );
        })}
      </div>
    </div>
  );
}

// Scales the fixed-width invoice sheet down to the column it sits in, keeping the full page
// visible: the wrapper takes the scaled size so the layout flows around it, and a
// ResizeObserver re-measures when the column or the sheet's content height changes.
function ScaledSheet({ width, children }: { width: number; children: React.ReactNode }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    const measure = () => {
      const containerWidth = containerRef.current?.clientWidth ?? width;
      const next = Math.min(containerWidth / width, 1);
      setScale(next);
      setHeight((sheetRef.current?.offsetHeight ?? 0) * next);
    };
    measure();
    const observer = new ResizeObserver(measure);
    if (containerRef.current) observer.observe(containerRef.current);
    if (sheetRef.current) observer.observe(sheetRef.current);
    return () => observer.disconnect();
  }, [width]);

  return (
    <div ref={containerRef} className="w-full">
      <div className="mx-auto overflow-hidden rounded-md shadow-lg" style={{ height, width: width * scale }}>
        <div ref={sheetRef} className="origin-top-left" style={{ width, transform: `scale(${scale})` }}>
          {children}
        </div>
      </div>
    </div>
  );
}
