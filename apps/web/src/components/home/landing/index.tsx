import ClosingCta from './ClosingCta';
import Faq from './Faq';
import FeatureTabs from './FeatureTabs';
import Hero from './Hero';
import InvoiceThemes from './InvoiceThemes';
import Pricing from './Pricing';
import ProofStrip from './ProofStrip';
import WhySwitch from './WhySwitch';

// Product landing for the public homepage: what the software does, who it is for, and a
// sign-up path. The catalogue storefront still lives at components/storefront.
export default function HomeLanding() {
  return (
    <div id="top" className="min-h-screen bg-background text-foreground antialiased">
      <Hero />
      <InvoiceThemes />
      <ProofStrip />
      <FeatureTabs />
      <Pricing />
      <WhySwitch />
      <Faq />
      <ClosingCta />
    </div>
  );
}
