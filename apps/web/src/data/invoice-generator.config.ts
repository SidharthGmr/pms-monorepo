import { FileText, ReceiptIndianRupee, ReceiptText, type LucideIcon } from 'lucide-react';

// Copy and reference data for the public invoice generator at /tools/invoice-generator. The
// tool renders the product's real invoice templates in the browser, so the copy here can
// honestly promise that nothing typed into the form leaves the visitor's device. The content
// sections are deliberately about OUR three layouts and the tool/software boundary - not the
// generic "elements of an invoice" filler every bill-maker page carries.
export const INVOICE_GEN_HERO = {
  eyebrow: 'Free tool, no sign-up',
  title: 'Invoice generator',
  lead: 'Fill in your shop, the customer and the items, watch the bill build itself, and download the PDF - a GST tax invoice on A4, a classic branded layout, or an 80mm slip for the POS roll.',
  points: ['Runs in your browser - nothing you type leaves it', 'GST split for same-state and inter-state sales', 'A4 tax invoice, classic layout and 80mm POS slip'],
} as const;

export const INVOICE_GEN_LAYOUTS = {
  eyebrow: 'The layouts',
  title: 'Three templates, three jobs',
  lead: 'These are the same templates Stocklivo prints from, not mock-ups drawn for this page. Pick by where the bill is going, not by looks.',
  items: [
    {
      icon: ReceiptIndianRupee,
      name: 'Tax Invoice',
      paper: 'A4',
      use: 'A GST-registered sale the buyer may claim credit on',
      carries:
        'The boxed GST format: GSTIN for both sides, HSN/SAC on every line, the CGST/SGST or IGST split, the amount in words, and received against balance.',
    },
    {
      icon: FileText,
      name: 'Classic',
      paper: 'A4',
      use: 'A branded bill for retail and services, where the sheet is also your letterhead',
      carries: 'Your logo and the navy-teal masthead up top, a summary strip, a ruled item table and the same settlement figures underneath.',
    },
    {
      icon: ReceiptText,
      name: 'POS Receipt',
      paper: '80mm roll',
      use: 'Counter sales going straight to a thermal printer',
      carries: 'A monospace slip - qty × rate per line, GST and payment mode at the foot. Text only, because a thermal head burns one colour and no greys.',
    },
  ],
} as const satisfies {
  eyebrow: string;
  title: string;
  lead: string;
  items: ReadonlyArray<{ icon: LucideIcon; name: string; paper: string; use: string; carries: string }>;
};

export const INVOICE_GEN_HANDOFF = {
  eyebrow: 'After this page',
  title: 'A bill maker types. Billing software remembers.',
  lead: 'Typing everything fresh is exactly what makes this page free and private - and exactly what gets old by the tenth bill. The table is honest about where each one stops.',
  columns: ['', 'This free tool', 'Stocklivo'],
  rows: [
    { what: 'Invoice number', here: 'You type it; continuity is on you', there: 'Runs serially per financial year on its own' },
    { what: 'Items and prices', here: 'Typed fresh on every bill', there: 'Picked from your catalogue; stock drops with the sale' },
    { what: 'The customer', here: 'Details keyed in each time', there: 'A party ledger that remembers dues and payments' },
    { what: 'After the download', here: 'A PDF on your device, nothing else', there: 'Posted into the day book, ledgers and GST summary' },
  ],
} as const;

export const INVOICE_GEN_FAQS = [
  {
    q: 'Where does what I type go?',
    a: 'Nowhere. The form, the live preview and the PDF are all built inside your browser - this page has no server writing your bill down. Close the tab and it is gone, so download the PDF before you do.',
  },
  {
    q: 'My rate list already includes GST. Can the bill work backwards?',
    a: 'Yes. Switch the prices to "GST included" and each line is split into taxable value and tax using Total x 100 / (100 + rate) - the same arithmetic as our GST calculator - so the bill’s total stays the round figure you actually charge.',
  },
  {
    q: 'I am not registered under GST. Can I still use this?',
    a: 'Yes. Leave both GSTIN boxes blank and set the rate to 0%, and you get a plain bill with no tax lines. Do not charge GST on it - collecting tax without a GSTIN is not allowed.',
  },
  {
    q: 'How should I number the bills?',
    a: 'Serially within a financial year, with no gaps you cannot explain - INV-2026-001 onwards works fine. This page keeps nothing between visits, so the counter lives wherever you track sales, or in billing software that runs it for you.',
  },
  {
    q: 'Why is there no logo on the POS receipt?',
    a: 'An 80mm thermal printer burns one colour and no greys, so anything grey or coloured turns to mud on paper. The slip stays text-only on purpose; your uploaded logo prints on the two A4 layouts.',
  },
  {
    q: 'Can I come back later and edit a bill?',
    a: 'No - nothing is saved, by design. If a bill needs correcting after it went out, rebuild it with the same number and date rather than issuing a fresh number. For bills you can reopen, search and raise credit notes against, you want actual billing software.',
  },
] as const;

export const INVOICE_GEN_DISCLAIMER =
  'This tool formats a bill from what you type; it does not validate GSTINs or rates. Confirm the slab for your HSN or SAC code on gst.gov.in, or with your accountant, before you bill on it.';
