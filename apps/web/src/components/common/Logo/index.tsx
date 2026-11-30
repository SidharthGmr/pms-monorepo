'use client';

import config from '@/config';
import Image, { ImageProps } from 'next/image';

type LogoProps = Omit<ImageProps, 'src' | 'alt'> & {
  logoType?: 'logo' | 'icon';
};

// The path is derived directly from logoType: the previous useState + useEffect dance made
// the browser download the icon first and swap to the full logo after hydration.
export default function Logo({ logoType = 'logo', width = logoType === 'icon' ? 80 : 100, height = 0, className = 'm-0 h-auto', ...props }: LogoProps) {
  const logoPath = logoType === 'icon' ? `${config.cdnUrl}/images/logo.png` : `${config.cdnUrl}/images/logo-full.png`;

  return <Image {...props} src={logoPath} alt={`${config.appName}`} width={width} height={height} className={className} priority />;
}

