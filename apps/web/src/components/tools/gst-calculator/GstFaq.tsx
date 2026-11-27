'use client';

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { GST_FAQS } from '@/data/gst-calculator.config';

// The card look comes from ui/accordion itself, so this stays bare: questions as values,
// first one open, capped at a reading width.
export default function GstFaq() {
  return (
    <Accordion type="single" collapsible defaultValue={GST_FAQS[0].q}>
      {GST_FAQS.map((item) => (
        <AccordionItem key={item.q} value={item.q}>
          <AccordionTrigger>{item.q}</AccordionTrigger>
          <AccordionContent>{item.a}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
