'use client';
import { useDashboardVariant } from '@/hooks/use-dashboard-variant';
import dynamic from 'next/dynamic';

// Code-split: only the chosen variant's chunk downloads, instead of all three layouts
// (~1,900 lines of components) landing in the /admin bundle together.
const DashboardBento = dynamic(() => import('./insights/DashboardBento'), { ssr: false });
const DashboardFocus = dynamic(() => import('./insights/DashboardFocus'), { ssr: false });
const DashboardInsights = dynamic(() => import('./insights/DashboardInsights'), { ssr: false });

// Three readings of the same data: Focus leads with what needs doing, Insights is the fuller
// analytical read, and Command is a bento of live tiles read at a glance. The choice is made in
// the top-bar settings menu (use-dashboard-variant), so the page itself carries no switcher.
export default function DashboardSwitcher() {
  const variant = useDashboardVariant();

  if (variant === 'insights') return <DashboardInsights />;
  if (variant === 'bento') return <DashboardBento />;
  return <DashboardFocus />;
}
