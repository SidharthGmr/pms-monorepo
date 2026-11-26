import HomeLanding from '@/components/home/landing';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Stocklivo - GST billing, inventory and accounting for Indian shops',
  description: 'Raise GST invoices in seconds, keep stock updated automatically and have your books ready for the accountant.',
};

export default function Page() {
  return <HomeLanding />;
}
