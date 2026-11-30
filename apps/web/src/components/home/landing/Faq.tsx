'use client';

import { Button } from '@/components/ui/button';
import GradientPanel from '@/components/common/gradient-panel';
import { BRAND } from '@/data/theme.config';
import { FAQS } from '@/data/landing.config';
import { MessageCircle, Phone } from 'lucide-react';
import Link from 'next/link';
import SectionHeader from './SectionHeader';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

// Uses the Radix primitive directly: the shared ui/accordion trigger ships with the admin's
// filled grey/blue styling, which is wrong for a marketing page. Items render as cards, the
// first one open by default, and a contact card fills the space under the left header.
export default function Faq() {
  return (
    <section id="faq" className="scroll-mt-20   py-16 lg:py-24">
      <div className="container grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-16">
        <div>
          <SectionHeader
            align="left"
            eyebrow="Questions"
            title="Before you start"
            lead="Anything else, write to us from the contact page and a person will reply, usually the same day."
          />

          <GradientPanel className="mt-8 rounded-xl border border-border p-6 shadow-sm">
            <p className="text-sm font-semibold text-foreground">Still have a question?</p>
            <p className="mt-1.5 text-sm text-muted-foreground">Ask us directly, a person replies, not a bot.</p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              <Button asChild icon={MessageCircle} iconPlacement="left" className="font-semibold">
                <Link href="/contact-us">Contact us</Link>
              </Button>
              <Button asChild variant="outline" icon={Phone} iconPlacement="left">
                <a href={`tel:${BRAND.phone}`}>{BRAND.phone}</a>
              </Button>
            </div>
          </GradientPanel>
        </div>

        <Accordion type="single" collapsible defaultValue={FAQS[0].q}>
          {FAQS.map((item) => (
            <AccordionItem key={item.q} value={item.q}>
              <AccordionTrigger>{item.q}</AccordionTrigger>
              <AccordionContent>{item.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        {/* <AccordionPrimitive.Root type="single" collapsible defaultValue="faq-0" className="space-y-3">
          {FAQS.map((item, index) => (
            <AccordionPrimitive.Item
              key={item.q}
              value={`faq-${index}`}
              className="group overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-colors data-[state=open]:border-primary data-[state=open]:bg-primary data-[state=open]:shadow-md data-[state=open]:shadow-primary/25"
            >
              <AccordionPrimitive.Header>
                <AccordionPrimitive.Trigger className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-base font-medium text-foreground transition-colors hover:text-primary group-data-[state=open]:text-primary-foreground group-data-[state=open]:hover:text-primary-foreground">
                  {item.q}
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground transition-colors group-data-[state=open]:bg-secondary group-data-[state=open]:text-secondary-foreground">
                    <ChevronDown className="h-4 w-4 transition-transform group-data-[state=open]:rotate-180" />
                  </span>
                </AccordionPrimitive.Trigger>
              </AccordionPrimitive.Header>
              <AccordionPrimitive.Content className="overflow-hidden text-sm leading-relaxed text-muted-foreground group-data-[state=open]:text-primary-foreground/80 data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
                <p className="border-t border-border/60 px-5 pb-5 pt-4 group-data-[state=open]:border-primary-foreground/15">{item.a}</p>
              </AccordionPrimitive.Content>
            </AccordionPrimitive.Item>
          ))}
        </AccordionPrimitive.Root> */}
      </div>
    </section>
  );
}
