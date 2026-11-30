import config from '@/config';
import { MetadataRoute } from 'next';

export const revalidate = 3600;

const BASE = (config.appUrl || 'http://localhost:3000').replace(/\/+$/, '');

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${BASE}/`, priority: 1 },
    { url: `${BASE}/about/`, priority: 0.5 },
    { url: `${BASE}/pricing/`, priority: 0.7 },
    { url: `${BASE}/contact-us/`, priority: 0.5 },
    { url: `${BASE}/tools/gst-calculator/`, priority: 0.6 },
    { url: `${BASE}/tools/invoice-generator/`, priority: 0.6 },
  ];
}
