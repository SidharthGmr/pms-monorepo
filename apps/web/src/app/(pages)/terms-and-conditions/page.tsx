import LegalPage from '@/components/common/legal-page';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms & Conditions - Stocklivo',
  description: 'The agreement that applies when you use Stocklivo.',
};

const SECTIONS = [
  {
    heading: 'The service',
    body: [
      'Stocklivo provides billing, inventory and accounting software for shops, delivered through the browser as a subscription. These terms apply the moment you create an account or use the service.',
    ],
  },
  {
    heading: 'Your account',
    list: [
      'Keep your login credentials safe; actions taken from your logins are treated as yours.',
      'Staff logins you create are your responsibility, including what access you grant each role.',
      'Give us accurate account details, including the GSTIN you print on invoices.',
    ],
  },
  {
    heading: 'Your data',
    body: [
      'The items, parties, invoices and books you enter are yours. We host and process them only to run the service, as described in the Privacy Policy. You are responsible for the accuracy of what you bill and file; Stocklivo computes figures from the data you enter but is not a substitute for your accountant.',
    ],
  },
  {
    heading: 'Plans, trial and payment',
    list: [
      'The free plan gives full access for 7 days, with no card required.',
      'Paid plans are billed monthly or yearly, in advance, at the prices shown on the pricing page plus applicable taxes.',
      'Yearly plans carry the discount shown at purchase and renew at the then-current price unless cancelled.',
      'Refunds are governed by the Refund Policy.',
    ],
  },
  {
    heading: 'Acceptable use',
    list: [
      'Do not use the service for anything unlawful, including issuing invoices you know to be false.',
      'Do not attempt to break, probe or overload the service, or access another store’s data.',
      'Do not resell or sublicense the service without a written agreement with us.',
    ],
  },
  {
    heading: 'Availability and support',
    body: [
      'We work to keep the service available at all times but do not promise uninterrupted operation. Planned maintenance is announced in advance where possible. Support is provided through the contact details on this site.',
    ],
  },
  {
    heading: 'Suspension and termination',
    body: [
      'You can stop using the service and cancel at any time. We may suspend or end access for non-payment or a serious breach of these terms, and will say why. After termination you can request an export of your data for 30 days, after which it may be deleted.',
    ],
  },
  {
    heading: 'Liability',
    body: [
      'The service is provided as-is. To the extent the law allows, our total liability for any claim is limited to the fees you paid in the three months before the event giving rise to it. We are not liable for indirect losses such as lost profits.',
    ],
  },
  {
    heading: 'Governing law',
    body: ['These terms are governed by the laws of India, and the courts at our registered place of business have jurisdiction.'],
  },
  {
    heading: 'Changes',
    body: [
      'We may update these terms as the product evolves. Material changes will be announced by email or in-app notice before they apply. Continuing to use the service after that means you accept the updated terms.',
    ],
  },
] as const;

export default function Page() {
  return (
    <LegalPage
      path="/terms-and-conditions"
      title="Terms & Conditions"
      updated="26 November 2026"
      intro="Short version: pay for what you use, keep your logins safe, your data stays yours, and do not misuse the service. The detail follows."
      sections={SECTIONS}
    />
  );
}
