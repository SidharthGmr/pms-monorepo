import ClosingCta from '@/components/home/landing/ClosingCta';
import Faq from '@/components/home/landing/Faq';
import Pricing from '@/components/home/landing/Pricing';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Stocklivo pricing - start free, pay when the shop is ready',
  description: 'Seven days of everything free, then Plus at Rs 100 or Pro at Rs 500 a month, with 20% off on yearly billing.',
};

export default function Page() {
  return (
    <div className="min-h-screen bg-background text-foreground antialiased">
      <Pricing />
      <Faq />
      <ClosingCta />
    </div>
  );
}
