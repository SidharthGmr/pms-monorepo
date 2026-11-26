import LegalPage from '@/components/common/legal-page';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Refund Policy - Stocklivo',
  description: 'When Stocklivo subscription payments are refunded and how to ask.',
};

const SECTIONS = [
  {
    heading: 'Try before you pay',
    body: [
      'Every account starts with 7 days of full access, free, with no card required. Use the trial to make sure Stocklivo fits your shop before paying anything.',
    ],
  },
  {
    heading: 'First purchase, 7-day money back',
    body: [
      'If you buy a paid plan and it is not working out, write to us within 7 days of the first payment and we will refund it in full. This applies once per account, to your first purchase of a plan, whether monthly or yearly.',
    ],
  },
  {
    heading: 'Renewals',
    list: [
      'Cancel any time from your account; cancelling stops the next charge and keeps your access until the period you paid for ends.',
      'If a renewal was charged and you did not mean to continue, tell us within 7 days of the charge and we will refund that renewal.',
      'Beyond those 7 days, renewal payments are not refunded, and part-used months or years are not refunded pro-rata.',
    ],
  },
  {
    heading: 'Duplicate or wrong charges',
    body: ['If you were charged twice, or charged the wrong amount, tell us and we will correct it in full regardless of timing.'],
  },
  {
    heading: 'How to ask for a refund',
    list: [
      'Email us from your registered email address with the invoice or payment reference.',
      'Approved refunds go back to the original payment method within 5 to 7 business days of approval.',
    ],
  },
  {
    heading: 'What refunds do not cover',
    list: [
      'Taxes collected on the payment, such as GST.',
      'Charges older than the windows above.',
      'Accounts closed for serious breach of the Terms & Conditions.',
      'Any hardware you bought elsewhere, such as printers or barcode scanners.',
    ],
  },
] as const;

export default function Page() {
  return (
    <LegalPage
      path="/refund-policy"
      title="Refund Policy"
      updated="26 November 2026"
      intro="We would rather you try Stocklivo free than pay and regret it. When money does change hands, this is how refunds work."
      highlights={['7-day free trial first', 'Money back within 7 days of a charge', 'Taxes are not refunded']}
      sections={SECTIONS}
    />
  );
}
