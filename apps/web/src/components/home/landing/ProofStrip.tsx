'use client';

import StatBand, { StatBandGrid, StatBandItem } from '@/components/common/stat-band';
import { PROOF } from '@/data/landing.config';

export default function ProofStrip() {
  return (
    <StatBand>
      <StatBandGrid>
        {PROOF.map((item, index) => (
          <StatBandItem key={item.label} icon={item.icon} label={item.label} value={item.value} index={index} />
        ))}
      </StatBandGrid>
    </StatBand>
  );
}
