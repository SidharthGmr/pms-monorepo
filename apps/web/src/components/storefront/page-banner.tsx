import { cn } from '@/lib/utils';
import { ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { ReactNode } from 'react';
import GradientPanel from '../common/gradient-panel';

export interface Crumb {
  label: string;
  href?: string;
}

interface PageBannerProps {
  title: string;
  eyebrow?: string;
  description?: string;
  crumbs?: Crumb[];
  /** Anything that belongs opposite the title - a count, a filter chip, a CTA. */
  aside?: ReactNode;
  className?: string;
}

// The masthead every inner page opens with, so /products, a product page and anything added
// later share one shape. It borrows the dark panel the homepage already uses for WidePromo -
// ruled grid, teal glow, navy wash - which keeps an inner page visibly part of the storefront
// rather than a bare admin-looking list.
export default function PageBanner({ title, eyebrow, description, crumbs, aside, className }: PageBannerProps) {
  return (
    <section className={cn('relative   overflow-hidden ', className)}>
      <GradientPanel className="border-b border-border py-10 lg:py-14">
        <div className="container">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex min-w-0 items-start gap-4">
              <div className="min-w-0">
                {eyebrow && <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-storefront-accent">{eyebrow}</span>}
                <h1 className={cn('text-2xl font-extrabold tracking-tight  sm:text-4xl', eyebrow && 'mt-1.5')}>{title}</h1>
                {description && <p className="mt-2 max-w-xl text-sm leading-relaxed text-storefront-surface-muted">{description}</p>}
              </div>
            </div>

            {aside && <div className="flex shrink-0 flex-wrap items-center gap-2">{aside}</div>}
          </div>

          <div className="relative">
            {crumbs && crumbs.length > 0 && (
              <nav aria-label="Breadcrumb" className="mb-4">
                <ol className="flex flex-wrap items-center gap-1 text-xs">
                  {crumbs.map((crumb, index) => {
                    const isLast = index === crumbs.length - 1;
                    return (
                      <li key={`${crumb.label}-${index}`} className="flex items-center gap-1">
                        {index > 0 && <ChevronRight aria-hidden className="h-3.5 w-3.5 text-muted-foreground/60" />}
                        {crumb.href && !isLast ? (
                          <Link
                            href={crumb.href}
                            className="rounded text-muted-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                          >
                            {crumb.label}
                          </Link>
                        ) : (
                          <span
                            aria-current={isLast ? 'page' : undefined}
                            className={cn('truncate', isLast ? 'font-medium text-foreground' : 'text-muted-foreground')}
                          >
                            {crumb.label}
                          </span>
                        )}
                      </li>
                    );
                  })}
                </ol>
              </nav>
            )}
          </div>
        </div>
      </GradientPanel>
    </section>
  );
}
