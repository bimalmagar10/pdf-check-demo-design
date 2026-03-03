import { ReactNode } from 'react';

import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar';
import { AppHeader } from '@/layout/app/app-header';
import { AppSidebar } from '@/layout/app/app-sidebar';

export const Layout = (props: { children?: ReactNode }) => {
  return (
    <SidebarProvider>
      <div
        className="flex min-h-svh w-full flex-col bg-background"
        data-testid="layout-app"
      >
        {/* Sticky header — always on top */}
        <AppHeader />

        {/* Sidebar + main content below the header */}
        <div className="flex min-h-0 flex-1">
          <AppSidebar />
          <SidebarInset>
            <div className="flex min-h-0 flex-1 flex-col">{props.children}</div>
          </SidebarInset>
        </div>
      </div>
    </SidebarProvider>
  );
};
