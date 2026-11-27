'use client';

import { downloadTemplateBill, templateBillBlobUrl } from '@/components/features/orders/template-bill';
import ClassicTemplate from '@/components/features/settings/invoice-templates/classic';
import ReceiptTemplate from '@/components/features/settings/invoice-templates/receipt';
import { SAMPLE_INVOICE } from '@/components/features/settings/invoice-templates/sample-data';
import TaxTemplate from '@/components/features/settings/invoice-templates/tax';
import { Button } from '@/components/ui/button';
import { INVOICE_THEMES } from '@/data/landing.config';
import { cn } from '@/lib/utils';
import { INVOICE_TEMPLATE_META } from '@pms/types';
import { Check, Download, ExternalLink, FileText, ReceiptIndianRupee, ReceiptText } from 'lucide-react';
import { useState } from 'react';
import SectionHeader from './SectionHeader';

// The product's real invoice templates, rendered with the shared sample invoice and scaled
// into a document peek, so the homepage shows exactly what the printer gets. The three shown
// mirror the invoice-template settings (Tax Invoice is the default there), with each tab's
// description pulled from the same meta the settings screen uses. The tabs rotate every 5s,
// driven by the progress bar on the active tab; hovering pauses the tour and a manual pick
// stops it, same as the features section.
const TEMPLATES = [
  { key: 'tax', label: 'Tax Invoice', badge: 'Default', icon: ReceiptIndianRupee, component: TaxTemplate },
  { key: 'classic', label: 'Classic', badge: null, icon: FileText, component: ClassicTemplate },
  { key: 'receipt', label: 'POS Receipt', badge: null, icon: ReceiptText, component: ReceiptTemplate },
] as const;

type TemplateKey = (typeof TEMPLATES)[number]['key'];

// A4 templates lay out at 794px; the window shows them scaled with the tail fading out.
const A4_WIDTH = 794;

function A4Peek({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative h-[480px] w-[318px] overflow-hidden rounded-md shadow-xl sm:h-[560px] sm:w-[493px]">
      <div className="origin-top-left scale-[0.4] sm:scale-[0.62]" style={{ width: A4_WIDTH }}>
        {children}
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-card to-transparent" />
    </div>
  );
}

export default function InvoiceThemes() {
  const [templateKey, setTemplateKey] = useState<TemplateKey>('tax');
  const [autoPlay, setAutoPlay] = useState(true);
  const [hovered, setHovered] = useState(false);

  const activeIndex = Math.max(
    0,
    TEMPLATES.findIndex((item) => item.key === templateKey)
  );
  const meta = INVOICE_TEMPLATE_META.find((entry) => entry.key === templateKey);
  const paperSize = meta?.width === 320 ? '80mm roll' : 'A4';

  const selectTemplate = (key: TemplateKey) => {
    setAutoPlay(false);
    setTemplateKey(key);
  };

  const advance = () => setTemplateKey(TEMPLATES[(activeIndex + 1) % TEMPLATES.length].key);

  // Both CTAs render the selected template with the same shared sample invoice shown in the
  // peek, via the orders' bill pipeline. The preview tab must open synchronously inside the
  // click or popup blockers eat it; the blob URL lands in it once the PDF has rendered.
  const [busy, setBusy] = useState<'download' | 'preview' | null>(null);
  const pdfOptions = () => ({ template: TEMPLATES[activeIndex].component, width: meta?.width });

  const downloadSample = async () => {
    setAutoPlay(false);
    setBusy('download');
    try {
      await downloadTemplateBill(SAMPLE_INVOICE, undefined, `sample-${templateKey}-invoice.pdf`, pdfOptions());
    } finally {
      setBusy(null);
    }
  };

  const previewSample = async () => {
    setAutoPlay(false);
    setBusy('preview');
    const tab = window.open('', '_blank');
    try {
      const url = await templateBillBlobUrl(SAMPLE_INVOICE, undefined, pdfOptions());
      if (tab) tab.location.href = url;
      else window.open(url, '_blank');
    } catch {
      tab?.close();
    } finally {
      setBusy(null);
    }
  };

  return (
    <section className=" pb-16 lg:pb-24">
      <div className="container">
        <SectionHeader title={INVOICE_THEMES.title} />

        <div onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
          <div role="tablist" aria-label="Invoice layout" className="mt-10 flex flex-wrap justify-center gap-2">
            {TEMPLATES.map((item) => {
              const selected = item.key === templateKey;
              return (
                <button
                  key={item.key}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => selectTemplate(item.key)}
                  className={cn(
                    'relative flex items-center gap-2 overflow-hidden rounded-full border px-4 py-2 text-sm font-medium transition-colors',
                    selected
                      ? 'border-primary bg-primary text-primary-foreground shadow-md shadow-primary/20'
                      : 'border-border bg-card text-muted-foreground hover:border-primary/30 hover:text-foreground'
                  )}
                >
                  <item.icon className="h-4 w-4 shrink-0" />
                  {item.label}
                  {item.badge && (
                    <span
                      className={cn(
                        'rounded-full px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider',
                        selected ? 'bg-primary-foreground/20 text-primary-foreground' : 'bg-secondary/15 text-secondary'
                      )}
                    >
                      {item.badge}
                    </span>
                  )}
                  {selected && autoPlay && (
                    <span
                      key={templateKey}
                      aria-hidden
                      onAnimationEnd={advance}
                      className="absolute inset-x-0 bottom-0 h-0.5 origin-left animate-tab-progress bg-primary-foreground/50 [animation-duration:5s] motion-reduce:animate-none"
                      style={{ animationPlayState: hovered ? 'paused' : 'running' }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="mx-auto mt-10 max-w-4xl">
            <div className="relative flex min-h-[560px] items-center justify-center overflow-hidden rounded-xl border border-border bg-gradient-to-br from-primary/[0.06] via-secondary/[0.07] to-primary/[0.04] p-6 shadow-sm sm:p-8">
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 [background-image:radial-gradient(hsl(var(--primary)/0.1)_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_78%)]"
              />
              <span className="absolute right-4 top-4 rounded-full border border-border bg-card px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-muted-foreground shadow-sm">
                {paperSize}
              </span>

              <div key={templateKey} className="relative flex animate-fade-up justify-center [animation-duration:350ms] motion-reduce:animate-none">
                {templateKey === 'tax' && (
                  <A4Peek>
                    <TaxTemplate invoice={SAMPLE_INVOICE} />
                  </A4Peek>
                )}
                {templateKey === 'classic' && (
                  <A4Peek>
                    <ClassicTemplate invoice={SAMPLE_INVOICE} />
                  </A4Peek>
                )}
                {templateKey === 'receipt' && (
                  <div className="max-h-[560px] overflow-hidden rounded-md shadow-xl">
                    <ReceiptTemplate invoice={SAMPLE_INVOICE} />
                  </div>
                )}
              </div>
            </div>
            {meta && <p className="mt-4 text-center text-sm text-muted-foreground">{meta.description}</p>}

            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              <Button
                type="button"
                icon={Download}
                iconPlacement="left"
                loading={busy === 'download'}
                disabled={busy !== null}
                onClick={() => void downloadSample()}
              >
                Download sample
              </Button>
              <Button
                type="button"
                variant="outline"
                icon={ExternalLink}
                iconPlacement="left"
                loading={busy === 'preview'}
                disabled={busy !== null}
                onClick={() => void previewSample()}
              >
                Preview invoice
              </Button>
            </div>
          </div>

          <ul className="mx-auto mt-6 flex max-w-3xl flex-wrap items-center justify-center gap-x-6 gap-y-2.5">
            {INVOICE_THEMES.points.map((point) => (
              <li key={point} className="flex items-center gap-2 text-sm font-medium text-foreground">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-secondary/15 text-secondary">
                  <Check className="h-3 w-3" strokeWidth={3} />
                </span>
                {point}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
