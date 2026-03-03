import { PanelLeft } from 'lucide-react';
import { createContext, ReactNode, useContext, useState } from 'react';

import { cn } from '@/lib/tailwind/utils';

type SidebarContextValue = {
  open: boolean;
  setOpen: (open: boolean) => void;
  openMobile: boolean;
  setOpenMobile: (open: boolean) => void;
  toggleSidebar: () => void;
};

const SidebarContext = createContext<SidebarContextValue | null>(null);

export const useSidebar = () => {
  const context = useContext(SidebarContext);
  if (!context) {
    throw new Error('useSidebar must be used within a SidebarProvider.');
  }
  return context;
};

export const SidebarProvider = ({
  children,
  defaultOpen = true,
}: {
  children?: ReactNode;
  defaultOpen?: boolean;
}) => {
  const [open, setOpen] = useState(defaultOpen);
  const [openMobile, setOpenMobile] = useState(false);

  const value: SidebarContextValue = {
    open,
    setOpen,
    openMobile,
    setOpenMobile,
    toggleSidebar: () => setOpen((prev) => !prev),
  };

  return (
    <SidebarContext.Provider value={value}>{children}</SidebarContext.Provider>
  );
};

export const SidebarTrigger = ({
  className,
  mobileOnly = false,
}: {
  className?: string;
  mobileOnly?: boolean;
}) => {
  const { toggleSidebar, setOpenMobile } = useSidebar();

  return (
    <button
      type="button"
      onClick={() => {
        if (mobileOnly) {
          setOpenMobile(true);
          return;
        }
        toggleSidebar();
      }}
      className={cn(
        'inline-flex size-9 items-center justify-center rounded-md border border-border bg-background text-foreground transition hover:bg-muted focus:outline-none focus:ring-2 focus:ring-ring/30',
        className
      )}
      aria-label="Toggle sidebar"
    >
      <PanelLeft className="size-4" />
    </button>
  );
};

export const Sidebar = ({
  children,
  className,
}: {
  children?: ReactNode;
  className?: string;
}) => {
  const { open, openMobile, setOpenMobile } = useSidebar();

  return (
    <>
      <aside
        className={cn(
          'hidden border-r border-border bg-card text-card-foreground md:flex md:flex-col md:transition-[width] md:duration-200',
          open ? 'md:w-64' : 'md:w-16',
          className
        )}
      >
        {children}
      </aside>

      {openMobile && (
        <div className="fixed inset-0 z-40 md:hidden">
          <button
            type="button"
            aria-label="Close sidebar overlay"
            onClick={() => setOpenMobile(false)}
            className="absolute inset-0 bg-black/40"
          />
          <aside
            className={cn(
              'relative z-10 h-full w-72 border-r border-border bg-card text-card-foreground',
              className
            )}
          >
            {children}
          </aside>
        </div>
      )}
    </>
  );
};

export const SidebarInset = ({
  children,
  className,
}: {
  children?: ReactNode;
  className?: string;
}) => (
  <main className={cn('flex min-w-0 flex-1 flex-col', className)}>{children}</main>
);

export const SidebarHeader = ({
  children,
  className,
}: {
  children?: ReactNode;
  className?: string;
}) => (
  <div
    className={cn('flex h-14 items-center border-b border-border px-3', className)}
  >
    {children}
  </div>
);

export const SidebarContent = ({
  children,
  className,
}: {
  children?: ReactNode;
  className?: string;
}) => <div className={cn('flex-1 overflow-y-auto p-2', className)}>{children}</div>;

export const SidebarFooter = ({
  children,
  className,
}: {
  children?: ReactNode;
  className?: string;
}) => (
  <div className={cn('border-t border-border p-2', className)}>{children}</div>
);

export const SidebarMenu = ({
  children,
  className,
}: {
  children?: ReactNode;
  className?: string;
}) => <ul className={cn('flex flex-col gap-1', className)}>{children}</ul>;

export const SidebarMenuItem = ({
  children,
  className,
}: {
  children?: ReactNode;
  className?: string;
}) => <li className={className}>{children}</li>;
