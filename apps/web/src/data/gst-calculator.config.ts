import { Boxes, FileSpreadsheet, Landmark, ReceiptIndianRupee, ShieldCheck, Smartphone, Users, type LucideIcon } from 'lucide-react';

// Copy and reference data for the public GST calculator at /tools/gst-calculator. The slabs
// and the comparison rows describe the rate structure that took effect on 22 September 2025;
// they live here so the page, the calculator and the FAQ never drift apart. Rates change by
// notification - keep GST_DISCLAIMER on the page whenever these are edited.
export const GST_RATES_EFFECTIVE_FROM = '22 September 2025';

export const GST_HERO = {
  eyebrow: 'Free tool, no sign-up',
  title: 'GST calculator',
  lead: 'Put in an amount, pick the rate, and get the taxable value, the GST and the CGST / SGST / IGST split the way it has to print on an invoice. It works both ways - add GST to a price, or pull GST out of one that already includes it.',
  points: ['Current slabs: 0%, 5%, 18% and 40%', 'Intra-state and inter-state splits', 'Nothing to install, nothing to sign up for'],
} as const;

/** Slab cards. `examples` is deliberately everyday goods, not HSN chapters. */
export const GST_SLABS: ReadonlyArray<{ rate: number; name: string; blurb: string; examples: string }> = [
  {
    rate: 0,
    name: 'Nil',
    blurb: 'Essentials and most life-saving medicines',
    examples: 'Fresh milk, paneer, bread, fresh fruit and vegetables, individual life and health insurance premiums',
  },
  {
    rate: 5,
    name: 'Merit',
    blurb: 'Daily-use goods and small services',
    examples: 'Packaged food, edible oil, namkeen, soap, toothpaste, hair oil, footwear and apparel priced under Rs 2,500',
  },
  {
    rate: 18,
    name: 'Standard',
    blurb: 'Where most billing actually sits',
    examples: 'Mobile phones, electronics, air conditioners, televisions, cement, small cars, and most services',
  },
  {
    rate: 40,
    name: 'Demerit',
    blurb: 'Sin and luxury goods',
    examples: 'Pan masala, tobacco, aerated and caffeinated drinks, luxury cars, motorcycles above 350cc',
  },
];

/** `direction` drives the arrow and the colour on the impact cell. */
export const GST_RATE_CHANGES: ReadonlyArray<{ item: string; old: string; now: string; impact: string; direction: 'down' | 'up' | 'same' }> = [
  { item: 'Packaged food, namkeen, sauces', old: '12%', now: '5%', impact: 'Cheaper', direction: 'down' },
  { item: 'Soap, shampoo, toothpaste, hair oil', old: '18%', now: '5%', impact: 'Cheaper', direction: 'down' },
  { item: 'Butter, ghee, paneer, dry fruits', old: '12%', now: '5%', impact: 'Cheaper', direction: 'down' },
  { item: 'Individual life and health insurance', old: '18%', now: 'Nil', impact: 'Exempt', direction: 'down' },
  { item: 'Air conditioners, large TVs, dishwashers', old: '28%', now: '18%', impact: 'Cheaper', direction: 'down' },
  { item: 'Cement', old: '28%', now: '18%', impact: 'Cheaper', direction: 'down' },
  { item: 'Small cars, bikes up to 350cc', old: '28%', now: '18%', impact: 'Cheaper', direction: 'down' },
  { item: 'Mobile phones', old: '18%', now: '18%', impact: 'No change', direction: 'same' },
  { item: 'Aerated drinks, pan masala, tobacco', old: '28% + cess', now: '40%', impact: 'Costlier', direction: 'up' },
  { item: 'Luxury cars, bikes above 350cc', old: '28% + cess', now: '40%', impact: 'Costlier', direction: 'up' },
];

export const GST_TYPES: ReadonlyArray<{ code: string; name: string; collectedBy: string; whenItApplies: string; share: string; icon: LucideIcon }> = [
  {
    code: 'CGST',
    name: 'Central GST',
    collectedBy: 'Central Government',
    whenItApplies: 'Buyer and seller are in the same state',
    share: 'Half the rate. On an 18% item that is 9%.',
    icon: Landmark,
  },
  {
    code: 'SGST',
    name: 'State GST',
    collectedBy: 'State Government, or UTGST in a union territory',
    whenItApplies: 'Buyer and seller are in the same state',
    share: 'The other half. On an 18% item that is 9%.',
    icon: Boxes,
  },
  {
    code: 'IGST',
    name: 'Integrated GST',
    collectedBy: 'Central Government, then shared with the destination state',
    whenItApplies: 'Buyer and seller are in different states, or it is an import',
    share: 'The full rate on one line. On an 18% item that is 18%.',
    icon: ReceiptIndianRupee,
  },
];

export const GST_METHODS = [
  {
    key: 'exclusive',
    title: 'Adding GST to a price',
    when: 'Your rate list is before tax and the bill has to add it on top.',
    formulas: ['GST = Amount x Rate / 100', 'Total = Amount + GST'],
    exampleLabel: 'Rs 1,000 at 18%',
    exampleLines: ['GST = 1,000 x 18 / 100 = Rs 180', 'Total = 1,000 + 180 = Rs 1,180'],
  },
  {
    key: 'inclusive',
    title: 'Pulling GST out of a price',
    when: 'You sell at a round MRP and need the taxable value underneath it.',
    formulas: ['Taxable = Total x 100 / (100 + Rate)', 'GST = Total - Taxable'],
    exampleLabel: 'Rs 1,180 at 18%',
    exampleLines: ['Taxable = 1,180 x 100 / 118 = Rs 1,000', 'GST = 1,180 - 1,000 = Rs 180'],
  },
] as const;

export const GST_BEYOND = {
  eyebrow: 'Beyond the calculator',
  title: 'A calculator does one line. A bill has twenty.',
  lead: 'Stocklivo works out the same split on every line of every invoice, then carries it into your stock, your ledger and your GST summary without anyone re-typing it.',
  items: [
    {
      icon: ReceiptIndianRupee,
      title: 'GST invoices that print',
      body: 'HSN, rate, CGST / SGST / IGST and the amount in words, on A4 or an 80mm thermal roll.',
    },
    {
      icon: Boxes,
      title: 'Stock moves with the bill',
      body: 'A sale drops the count, a purchase raises it. No separate stock register to reconcile.',
    },
    {
      icon: FileSpreadsheet,
      title: 'Rate-wise GST summary',
      body: 'Output tax grouped by slab, ready for the return, with the purchase side alongside it.',
    },
    { icon: Smartphone, title: 'Bills from a phone', body: 'The counter, the delivery boy and the owner all work off the same screen.' },
    { icon: Users, title: 'Party-wise outstanding', body: 'Udhaar tracked against the invoice it came from, with reminders you can send.' },
    {
      icon: ShieldCheck,
      title: 'Your books, your data',
      body: 'Each store sees only its own records, access follows roles, and backups run on their own.',
    },
  ],
} as const;

export const GST_FAQS = [
  {
    q: 'What are the current GST slabs in India?',
    a: 'Four of them: 0%, 5%, 18% and 40%. This structure took effect on 22 September 2025 and replaced the earlier five-slab system, which also had 12% and 28%. Most of what sat at 12% moved down to 5%, and most of what sat at 28% moved down to 18%. A short demerit list - tobacco, pan masala, aerated drinks, luxury vehicles - moved up to 40%.',
  },
  {
    q: 'What is the difference between CGST, SGST and IGST?',
    a: 'It depends on where the buyer is. Sell inside your own state and the rate splits in half - CGST to the Centre, SGST to the state - so an 18% item prints as 9% plus 9%. Sell to another state and the whole 18% goes on one line as IGST. The customer pays the same either way; only the split on the invoice changes.',
  },
  {
    q: 'How do I remove GST from an amount that already includes it?',
    a: 'Divide, do not subtract. Taxable value = Total x 100 / (100 + rate). On Rs 1,180 at 18% that gives Rs 1,000, and the GST is the Rs 180 left over. Taking 18% off Rs 1,180 directly would give Rs 212.40, which is wrong.',
  },
  {
    q: 'Which rate applies to the thing I sell?',
    a: 'It follows the HSN code for goods or the SAC code for services, not the category name. Look the code up on the GST portal at gst.gov.in, or check an existing supplier invoice for the same item. If you bill the item often, set the rate once against the item in your billing software so it is never keyed by hand.',
  },
  {
    q: 'Which rate applies to a sale made before 22 September 2025?',
    a: 'The rate that was in force at the time of supply. An invoice raised before that date stays on the old structure even if payment comes later. Mixing the two is the usual reason GSTR-1 and GSTR-3B stop matching, so keep the invoice date honest.',
  },
  {
    q: 'Is this calculator free, and do I need an account?',
    a: 'Free, and no. Nothing is stored and nothing is sent anywhere - the arithmetic runs in your browser. You only need an account if you want Stocklivo to raise the actual invoice.',
  },
  {
    q: 'Can I claim input tax credit on the GST I pay?',
    a: 'A registered business can, on purchases made for the business, as long as the supplier has filed and the invoice carries your GSTIN. It is not available on personal purchases or on the blocked list. Claim it against your output tax in the return rather than netting it off on the invoice.',
  },
  {
    q: 'Does the calculator handle a custom rate?',
    a: 'Yes. The slab buttons cover the usual ones, including 12% and 28% for older invoices, and the rate box next to them takes any figure you type if you need something else.',
  },
] as const;

export const GST_DISCLAIMER =
  'This calculator works out tax on an amount; it is not tax advice. Rates change by notification - confirm the slab for your HSN or SAC code on gst.gov.in, or with your accountant, before you bill on it.';
