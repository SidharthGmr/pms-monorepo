import { BRAND, FOOTER_COLUMNS } from '@/data/theme.config';
import { ArrowUp, Headphones, Mail, MapPin, Phone } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer id="footer" className="relative overflow-hidden bg-storefront-surface text-storefront-surface-foreground">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 [background-image:radial-gradient(rgb(255_255_255/0.04)_1px,transparent_1px)] [background-size:20px_20px]"
      />
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-storefront-accent/60 to-transparent" />
      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4 lg:grid-cols-5">
          {/* The brand block reads as one unit: mark, then what it does, then where to find it.
              The light cut of the logo is used because the navy half of the standard one would
              disappear into this surface. */}
          <div className="col-span-2">
            <Link
              href="/"
              title={BRAND.name}
              className="inline-block rounded-lg outline-none transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-storefront-accent focus-visible:ring-offset-2 focus-visible:ring-offset-storefront-surface"
            >
              <Image src="/logo-full-light.png" alt={BRAND.name} width={960} height={223} priority={false} className="h-11 w-auto object-contain sm:h-12" />
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-storefront-surface-muted">{BRAND.tagline}</p>
            <address className="mt-5 space-y-2.5 border-t border-storefront-surface-border pt-5 text-sm not-italic text-storefront-surface-muted">
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4 shrink-0" />
                {BRAND.address}
              </p>
              <p>
                <a href={`tel:${BRAND.phone}`} className="flex items-center gap-2 transition-colors hover:text-storefront-surface-heading">
                  <Phone className="h-4 w-4 shrink-0" />
                  {BRAND.phone}
                </a>
              </p>
              <p>
                <a href={`mailto:${BRAND.email}`} className="flex items-center gap-2 transition-colors hover:text-storefront-surface-heading">
                  <Mail className="h-4 w-4 shrink-0" />
                  {BRAND.email}
                </a>
              </p>
            </address>
          </div>

          {FOOTER_COLUMNS.map((column) => (
            <div key={column.title} className="space-y-3">
              <h4 className="text-sm font-semibold text-storefront-surface-heading">{column.title}</h4>
              <ul className="space-y-2">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-sm text-storefront-surface-muted transition-colors hover:text-storefront-surface-heading">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-storefront-surface-border pt-6 text-sm text-storefront-surface-muted sm:flex-row">
          <p>
            © {new Date().getFullYear()} {BRAND.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <span className="flex items-center gap-2 text-xs">
              <Headphones className="h-4 w-4" />
              {BRAND.supportNote}
            </span>
            <a
              href="#top"
              className="flex items-center gap-1.5 text-xs font-medium text-storefront-surface-muted transition-colors hover:text-storefront-surface-heading"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              Back to top
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
