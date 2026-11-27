import PlanCountdownBanner from '@/components/common/plan-guard/plan-countdown-banner';
import HeaderDashboard from '@/components/Header/dashboard/page';
import { AppSidebar } from '@/components/Header/dashboard/sidebar/app-sidebar';
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <PlanCountdownBanner />
        <HeaderDashboard />
        <div className="flex-1 p-3 sm:p-4 lg:p-6">{children}</div>
      </SidebarInset>
    </SidebarProvider>
  );
}
