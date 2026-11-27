'use client';

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { INVOICE_GEN_FAQS } from '@/data/invoice-generator.config';

// Same shape as the GST calculator's FAQ: the card look comes from ui/accordion itself,
// questions are the values, first one open.
export default function InvoiceGeneratorFaq() {
  return (
    <Accordion type="single" collapsible defaultValue={INVOICE_GEN_FAQS[0].q}>
      {INVOICE_GEN_FAQS.map((item) => (
        <AccordionItem key={item.q} value={item.q}>
          <AccordionTrigger>{item.q}</AccordionTrigger>
          <AccordionContent>{item.a}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
