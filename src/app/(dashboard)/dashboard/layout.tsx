"use client"

import { DashboardSidebar } from '@/components/dashboard/dashboard-sidebar';
import { DashboardHeader } from '@/components/dashboard/dashboard-header';
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <SidebarProvider className="min-h-screen w-screen bg-background">
          <DashboardSidebar />
          <SidebarInset>
              <DashboardHeader />
              <main className="flex-1 p-6">
                  {children}
              </main> 
          </SidebarInset>
    </SidebarProvider>
  );
}