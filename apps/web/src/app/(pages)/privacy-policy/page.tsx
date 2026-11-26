import LegalPage from '@/components/common/legal-page';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy - Stocklivo',
  description: 'What Stocklivo collects, how it is used, and the choices you have.',
};

const SECTIONS = [
  {
    heading: 'What we collect',
    body: ['We collect only what the service needs to work:'],
    list: [
      'Account details: your name, email address, phone number and the store name you register.',
      'Store data you enter: items, prices, stock, parties, invoices, payments, expenses and staff records.',
      'Usage and device information: log data such as IP address, browser type and the pages you open, used to keep the service secure and to fix problems.',
    ],
  },
  {
    heading: 'How we use it',
    list: [
      'To run the service: billing, stock, reports and everything you see in the app.',
      'To contact you about your account, such as receipts, renewal notices and important changes.',
      'To improve the product, using aggregated usage patterns rather than your business records.',
      'We do not sell your data, and we do not use your store records for advertising.',
    ],
  },
  {
    heading: 'Where it lives and how it is protected',
    body: [
      'Your data is stored on managed cloud infrastructure. Connections are encrypted in transit, access is limited to your logins by role, and each store sees only its own records. Backups run automatically so your books survive a lost or broken device.',
    ],
  },
  {
    heading: 'Cookies and local storage',
    body: [
      'We use cookies and browser storage to keep you signed in, remember preferences like language, and keep the app fast. We do not run third-party advertising trackers.',
    ],
  },
  {
    heading: 'Sharing',
    body: [
      'We share data only with the service providers that host and operate the platform, such as cloud hosting, file storage and email delivery, and only to the extent needed to run it. We may disclose information when the law requires it.',
    ],
  },
  {
    heading: 'Your rights',
    list: [
      'You can export your items, parties and transactions from the app.',
      'You can correct your account details at any time from your profile.',
      'You can ask us to delete your account and its data by writing to us from your registered email. Deletion is permanent and we may retain records the law requires us to keep, such as tax invoices.',
    ],
  },
  {
    heading: 'Changes to this policy',
    body: [
      'If this policy changes in a way that matters, we will tell you by email or an in-app notice before the change takes effect. The date at the top always shows the current version.',
    ],
  },
] as const;

export default function Page() {
  return (
    <LegalPage
      path="/privacy-policy"
      title="Privacy Policy"
      updated="26 November 2026"
      intro="Stocklivo is billing, inventory and accounting software for shops. Your business records belong to you. This page explains what we collect, why, and the choices you have."
      sections={SECTIONS}
    />
  );
}
