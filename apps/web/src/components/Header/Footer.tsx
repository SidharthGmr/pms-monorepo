import { BRAND, FOOTER_COLUMNS } from '@/data/theme.config';
import { ArrowUp, Headphones, Mail, MapPin, Phone } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const CONTACT_ROWS: ReadonlyArray<{ icon: typeof MapPin; label: string; href?: string }> = [
  { icon: MapPin, label: BRAND.address },
  { icon: Phone, label: BRAND.phone, href: `tel:${BRAND.phone}` },
  { icon: Mail, label: BRAND.email, href: `mailto:${BRAND.email}` },
];

// The page closes on the navy CTA band, so the footer sits on the light neutral instead:
// it reads as a separate slab under that band and bookends the light header. Three stacked
// rows - brand beside the link columns, a divided contact strip, then the legal line - so
// the link columns and the brand block never have to balance each other's height.
export default function Footer() {
  return (
    <footer id="footer" className="border-t border-border bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 py-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Link href="/" title={BRAND.name} className="inline-block rounded-lg outline-none transition-opacity hover:opacity-80">
              <Image src="/logo-full.png" alt={BRAND.name} width={960} height={223} className="h-9 w-auto object-contain dark:hidden" />
              <Image src="/logo-full-light.png" alt={BRAND.name} width={960} height={223} className="hidden h-9 w-auto object-contain dark:block" />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">{BRAND.tagline}</p>
            <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-secondary/30 bg-secondary/10 px-3 py-1.5 text-xs font-semibold text-secondary">
              <Headphones className="h-3.5 w-3.5" />
              {BRAND.supportNote}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-7 lg:col-start-6">
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.title}>
                <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-foreground">{column.title}</h4>
                <span aria-hidden className="mt-3 block h-px w-6 bg-secondary/60" />
                <ul className="mt-4 space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-muted-foreground underline-offset-4 transition-colors hover:text-secondary hover:underline"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-5 border-t border-border py-5 sm:flex-row sm:items-center">
          <address className="flex flex-wrap items-center gap-x-5 gap-y-2.5 text-sm not-italic text-muted-foreground">
            {CONTACT_ROWS.map((row, index) => {
              const content = (
                <>
                  <row.icon className="h-4 w-4 shrink-0 text-secondary" />
                  {row.label}
                </>
              );
              return (
                <span key={row.label} className={index > 0 ? 'sm:border-l sm:border-border sm:pl-5' : undefined}>
                  {row.href ? (
                    <a href={row.href} className="flex items-center gap-2 transition-colors hover:text-foreground">
                      {content}
                    </a>
                  ) : (
                    <span className="flex items-center gap-2">{content}</span>
                  )}
                </span>
              );
            })}
          </address>

          <a
            href="#top"
            className="flex shrink-0 items-center gap-1.5 rounded-full border border-border bg-background px-3.5 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-secondary hover:text-secondary"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            Back to top
          </a>
        </div>

        <div className="flex flex-col items-center justify-between gap-2 border-t border-border py-5 text-xs text-muted-foreground sm:flex-row">
          <p>
            © {new Date().getFullYear()} {BRAND.name}. All rights reserved.
          </p>
          <p>{BRAND.utilityMessage}</p>
        </div>
      </div>
    </footer>
  );
}
