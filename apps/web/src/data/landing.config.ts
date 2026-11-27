import {
  BarChart3,
  BookOpen,
  Boxes,
  Cog,
  CreditCard,
  Cross,
  FileText,
  Landmark,
  Languages,
  ReceiptText,
  Shirt,
  ShoppingBasket,
  Smartphone,
  Star,
  Store,
  ReceiptIndianRupee,
  Timer,
  Truck,
  Tv,
  Users,
  UtensilsCrossed,
  Wrench,
  type LucideIcon,
} from 'lucide-react';

// Copy for the product landing page. Figures in PROOF are placeholders until marketing supplies
// the real ones - keep them honest, a wrong number here ends up in a sales call.
export const LANDING_HERO = {
  eyebrow: 'GST billing, stock and accounts in one place',
  headline: ['Run the shop from one screen.'],
  headlineSpan: ['Bill, stock, books.'],
  body: 'Stocklivo is billing and inventory software for Indian shops. Raise a GST invoice in seconds, watch stock update on its own, and have your P&L ready for the accountant without a spreadsheet.',
  primary: { label: 'Get Started', href: '/sign-up' },
  secondary: { label: 'See it in action', href: '#features' },
  bullets: [
    { icon: CreditCard, label: 'No card needed' },
    { icon: Store, label: 'Free for one store' },
    { icon: Timer, label: 'Set up in under ten minutes' },
  ],
} as const;

export const PROOF: ReadonlyArray<{ icon: LucideIcon; value: string; label: string }> = [
  { icon: Store, value: '1,200+', label: 'shops billing daily' },
  { icon: ReceiptText, value: '40 lakh+', label: 'invoices raised' },
  { icon: Star, value: '4.8', label: 'average rating' },
  { icon: Languages, value: '9', label: 'Indian languages' },
];

export const INVOICE_THEMES = {
  eyebrow: 'Invoice themes',
  title: 'Bills that carry your brand',
  lead: 'The exact templates your printer gets: a GST tax invoice for A4, a classic brand layout, and a slip for the 3-inch POS roll. Every print carries your name, logo and GSTIN.',
  points: [
    'Your logo, name and GSTIN on every print',
    'GST-ready, with HSN and the amount in words',
    'Prints on A4 and 80mm thermal rolls',
    'Set your default once in settings',
  ],
} as const;

export const PRICING = {
  yearlyDiscount: 0.2,
  trustLine: 'No card needed to start. Cancel anytime.',
  plans: [
    {
      key: 'free',
      name: 'Free',
      tagline: 'Try everything for 7 days',
      monthly: 0,
      note: 'Full access for 7 days',
      cta: { label: 'Start free trial', href: '/sign-up' },
      includesLabel: 'Includes',
      features: ['Every Pro feature unlocked', 'One store with your full catalogue', 'GST invoices, stock and dues', 'No card needed'],
      featured: false,
    },
    {
      key: 'plus',
      name: 'Plus',
      tagline: 'For a single shop counter',
      monthly: 100,
      note: 'Per store, per month',
      cta: { label: 'Get Plus', href: '/sign-up' },
      includesLabel: 'Includes',
      features: [
        'GST billing on A4 and thermal',
        'Live stock with low-stock alerts',
        'Party dues and payment tracking',
        'Day book and daily summary',
        'Two staff logins',
      ],
      featured: false,
    },
    {
      key: 'pro',
      name: 'Pro',
      tagline: 'For growing shops and chains',
      monthly: 500,
      note: 'Per account, per month',
      cta: { label: 'Get Pro', href: '/sign-up' },
      includesLabel: 'Everything in Plus, and',
      features: [
        'Ledgers, P&L and GST reports',
        'Multiple stores in one account',
        'Unlimited staff with role-based access',
        'Staff attendance and salary',
        'Priority support',
      ],
      featured: true,
    },
  ],
} as const;

export const CLOSING_CTA = {
  title: 'Bill your first customer today',
  lead: 'Create your store, add your top-selling items and print the first GST bill, all in one sitting. Parties, barcodes and opening stock can wait for a quiet hour.',
  steps: ['Create your store', 'Add items, or import them from Excel', 'Print or WhatsApp the first bill'],
} as const;

export type LandingFeature = {
  key: string;
  icon: LucideIcon;
  label: string;
  tagline: string;
  title: string;
  body: string;
  points: readonly string[];
};

export const FEATURES: readonly LandingFeature[] = [
  {
    key: 'billing',
    icon: ReceiptIndianRupee,
    label: 'Billing',
    tagline: 'GST bills in seconds',
    title: 'GST invoices that take seconds, not minutes',
    body: 'Pick the party, scan or search the items, and the tax, HSN and serial number fill themselves. Print on A4 or a 3-inch thermal roll, or send the PDF on WhatsApp.',
    points: [
      'CGST, SGST and IGST worked out per line',
      'Estimates convert to invoices in one tap',
      'Item-wise and bill-wise discounts',
      'Serial invoice numbers per financial year',
    ],
  },
  {
    key: 'inventory',
    icon: Boxes,
    label: 'Inventory',
    tagline: 'Live stock counts',
    title: 'Stock that updates itself with every bill',
    body: 'Every sale, purchase and return moves stock without a second entry. Low-stock items surface before the shelf is empty, and price history shows what you paid last time.',
    points: [
      'Variants, barcodes and MRP per SKU',
      'Low-stock and reorder alerts',
      'Receive stock against purchase orders',
      'Full stock history per item',
    ],
  },
  {
    key: 'payments',
    icon: Landmark,
    label: 'Payments',
    tagline: 'Dues and reminders',
    title: 'Know who owes what, today',
    body: 'Record cash, UPI, card or bank payments against any bill. Part payments and advances allocate cleanly, so the party statement is always right.',
    points: ['Split and partial payments', 'Party-wise outstanding at a glance', 'Payment allocation across bills', 'Day book for the cash counter'],
  },
  {
    key: 'accounting',
    icon: FileText,
    label: 'Accounting',
    tagline: 'Books kept for you',
    title: 'Books your CA will actually use',
    body: 'Double-entry ledgers run underneath the billing screen. Expenses, journal entries and financial years are all there, with an audit log of who changed what.',
    points: ['Ledger accounts and ledger book', 'Expense tracking by head', 'Profit and loss per financial year', 'Audit trail on every posting'],
  },
  {
    key: 'reports',
    icon: BarChart3,
    label: 'Reports',
    tagline: 'Numbers built in',
    title: 'The numbers that matter, without exporting',
    body: 'Sales, purchases, GST input credit and party statements are built in. Filter by date, store or party and share the PDF.',
    points: ['GST summary with input credit', 'Party statement with running balance', 'Sales and purchase registers', 'Fast and slow-moving items'],
  },
  {
    key: 'team',
    icon: Users,
    label: 'Staff',
    tagline: 'Right access per person',
    title: 'One login per person, the right access for each',
    body: 'Cashiers bill, managers see reports, the owner sees everything. Track attendance and salaries from the same place.',
    points: ['Role-based access', 'Multiple stores under one account', 'Staff attendance and salary', 'Works on phone, tablet and desktop'],
  },
];

// One soft tint per card, applied by index - the multi-colour boxes the feature tabs use on
// the homepage, shared so other pages can reuse the exact same recipe. Written out in full
// because Tailwind's JIT scans for literal class names.
export const CARD_TINTS = [
  {
    card: 'border-amber-500/30 bg-amber-500/10 hover:border-amber-500/50',
    icon: 'bg-amber-500/15 text-amber-600 dark:text-amber-400',
    ghost: 'text-amber-600/10 dark:text-amber-400/10',
    solid: 'border-amber-500 bg-amber-500/20 shadow-amber-500/20',
    panel: 'border-amber-500/40 bg-amber-500/10 shadow-amber-500/10',
    bar: 'bg-amber-600/70',
  },
  {
    card: 'border-emerald-500/30 bg-emerald-500/10 hover:border-emerald-500/50',
    icon: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400',
    ghost: 'text-emerald-600/10 dark:text-emerald-400/10',
    solid: 'border-emerald-500 bg-emerald-500/20 shadow-emerald-500/20',
    panel: 'border-emerald-500/40 bg-emerald-500/10 shadow-emerald-500/10',
    bar: 'bg-emerald-600/70',
  },
  {
    card: 'border-blue-500/30 bg-blue-500/10 hover:border-blue-500/50',
    icon: 'bg-blue-500/15 text-blue-600 dark:text-blue-400',
    ghost: 'text-blue-600/10 dark:text-blue-400/10',
    solid: 'border-blue-500 bg-blue-500/20 shadow-blue-500/20',
    panel: 'border-blue-500/40 bg-blue-500/10 shadow-blue-500/10',
    bar: 'bg-blue-600/70',
  },
  {
    card: 'border-violet-500/30 bg-violet-500/10 hover:border-violet-500/50',
    icon: 'bg-violet-500/15 text-violet-600 dark:text-violet-400',
    ghost: 'text-violet-600/10 dark:text-violet-400/10',
    solid: 'border-violet-500 bg-violet-500/20 shadow-violet-500/20',
    panel: 'border-violet-500/40 bg-violet-500/10 shadow-violet-500/10',
    bar: 'bg-violet-600/70',
  },
  {
    card: 'border-rose-500/30 bg-rose-500/10 hover:border-rose-500/50',
    icon: 'bg-rose-500/15 text-rose-600 dark:text-rose-400',
    ghost: 'text-rose-600/10 dark:text-rose-400/10',
    solid: 'border-rose-500 bg-rose-500/20 shadow-rose-500/20',
    panel: 'border-rose-500/40 bg-rose-500/10 shadow-rose-500/10',
    bar: 'bg-rose-600/70',
  },
  {
    card: 'border-cyan-500/30 bg-cyan-500/10 hover:border-cyan-500/50',
    icon: 'bg-cyan-500/15 text-cyan-600 dark:text-cyan-400',
    ghost: 'text-cyan-600/10 dark:text-cyan-400/10',
    solid: 'border-cyan-500 bg-cyan-500/20 shadow-cyan-500/20',
    panel: 'border-cyan-500/40 bg-cyan-500/10 shadow-cyan-500/10',
    bar: 'bg-cyan-600/70',
  },
] as const;

export const INDUSTRIES: ReadonlyArray<{ label: string; icon: LucideIcon; image: string; alt: string }> = [
  { label: 'Pharmacy', icon: Cross, image: '/images/shop-types/cat-pharmacy.webp', alt: 'Pharmacist at the counter of a pharmacy' },
  { label: 'Electronics', icon: Tv, image: '/images/shop-types/cat-electronics.webp', alt: 'Televisions on display in an electronics store' },
  { label: 'Garments and footwear', icon: Shirt, image: '/images/shop-types/cat-garments.webp', alt: 'Clothes on hangers in a garment store' },
  { label: 'Hardware', icon: Wrench, image: '/images/shop-types/cat-hardware.webp', alt: 'Wall of tools in a hardware store' },
  {
    label: 'Mobile and accessories',
    icon: Smartphone,
    image: '/images/shop-types/cat-mobile.webp',
    alt: 'Smartphones on display stands in a mobile shop',
  },
  { label: 'Stationery and books', icon: BookOpen, image: '/images/shop-types/cat-stationery.webp', alt: 'Notebooks on a stationery shop shelf' },
  {
    label: 'Kirana and grocery',
    icon: ShoppingBasket,
    image: '/images/shop-types/cat-kirana.webp',
    alt: 'Shop owner behind the counter of a kirana store',
  },

  { label: 'Wholesale distributors', icon: Truck, image: '/images/shop-types/cat-wholesale.webp', alt: 'Stacked boxes in a wholesale warehouse' },
  { label: 'Restaurants', icon: UtensilsCrossed, image: '/images/shop-types/cat-restaurant.webp', alt: 'Vegetarian thali served at a restaurant' },
  { label: 'Auto parts', icon: Cog, image: '/images/shop-types/cat-autoparts.webp', alt: 'Shelves of spare parts in an auto parts store' },
];

export const SWITCH_REASONS = [
  { before: 'Bill book and a calculator at the counter', after: 'Scan the barcode, the bill prints with GST' },
  { before: 'Stock count on a Sunday with a notebook', after: 'Live stock on every item, every sale' },
  { before: 'Udhaar remembered in a diary', after: 'Party-wise outstanding with reminders' },
  { before: 'Monthly Excel sent to the CA', after: 'P&L and GST summary ready to share' },
] as const;

export const FAQS = [
  {
    q: 'Is Stocklivo free to use?',
    a: 'Yes. The core billing and stock features are free for a single store. Paid plans add more stores, more staff logins and accounting reports.',
  },
  {
    q: 'Does it work without internet?',
    a: 'Stocklivo is a web app and needs a connection to sync. The app shell installs on your phone or desktop and opens instantly, and the catalogue stays cached so you can look items up between connections.',
  },
  {
    q: 'Can I move my data from Tally or Excel?',
    a: 'Items, parties and opening stock can be imported from a spreadsheet. For Tally, export the item and ledger masters to Excel and import them the same way.',
  },
  {
    q: 'Is my data safe?',
    a: 'Each store has its own isolated data, every request is authenticated, and backups run automatically. Staff see only what their role allows.',
  },
  {
    q: 'Which devices does it run on?',
    a: 'Any modern browser on Android, iPhone, Windows or Mac. It can also be installed as an app from the browser.',
  },
] as const;
