import GradientPanel from '@/components/common/gradient-panel';
import ContactForm from '@/components/forms/contact-form';
import PageBanner from '@/components/storefront/page-banner';
import { Button } from '@/components/ui/button';
import { CardDescription } from '@/components/ui/card';
import config from '@/config';
import { BRAND, CONTACT } from '@/data/theme.config';
import { Mail, Phone } from 'lucide-react';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: `Contact us - ${config.appName}`,
  description: CONTACT.banner.description,
};

export default function ContactUsPage() {
  return (
    <main>
      <PageBanner title={CONTACT.banner.title} description={CONTACT.banner.description} />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex gap-8  lg:items-start lg:gap-12">
          <div className="min-w-0 lg:flex-1">
            <ContactForm />
          </div>

          <aside className="min-w-0 space-y-4 lg:w-5/12">
            <div className="rounded-xl border border-border bg-card p-6 shadow-sm sm:p-7">
              <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-secondary">{CONTACT.aside.title}</h2>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{CONTACT.aside.body}</p>

              <dl className="mt-5 divide-y divide-border border-t border-border">
                {CONTACT.channels.map(({ icon: Icon, label, key, as }) => {
                  const value = BRAND[key];
                  const href = as === 'tel' ? `tel:${value.replace(/\s/g, '')}` : as === 'mailto' ? `mailto:${value}` : null;

                  return (
                    <div key={label} className="flex items-center justify-between gap-4 py-3.5">
                      <dt className="flex shrink-0 items-center gap-2 text-sm text-muted-foreground">
                        <Icon aria-hidden className="h-4 w-4 text-muted-foreground/70" strokeWidth={2} />
                        {label}
                      </dt>
                      <dd className="min-w-0 break-words text-right text-sm font-medium text-foreground">
                        {href ? (
                          <a href={href} className="rounded transition-colors hover:text-primary hover:underline underline-offset-4">
                            {value}
                          </a>
                        ) : (
                          value
                        )}
                      </dd>
                    </div>
                  );
                })}
              </dl>
            </div>

            <GradientPanel>
              <h3 className="text-lg font-bold text-foreground">Asking about an order?</h3>
              <CardDescription className="leading-relaxed ">
                Include the order number from your invoice (it looks like <span className="font-mono text-xs text-foreground">ORD-20261012-1234</span>
                ) and we can answer in one reply instead of two.
              </CardDescription>
              <div className="mt-4 flex flex-wrap gap-2.5">
                <Button asChild icon={Mail} iconPlacement="left" className="font-semibold">
                  <a href={`mailto:${BRAND.email}`}>Contact us</a>
                </Button>
                <Button asChild variant="outline" icon={Phone} iconPlacement="left">
                  <a href={`tel:${BRAND.phone}`}>{BRAND.phone}</a>
                </Button>
              </div>
            </GradientPanel>
          </aside>
        </div>
      </section>
    </main>
  );
}
