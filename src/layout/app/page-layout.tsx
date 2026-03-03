import { ReactNode } from 'react';
import { Link, useLocation } from '@tanstack/react-router';
import { ChevronRight, Home } from 'lucide-react';

import { cn } from '@/lib/tailwind/utils';

import { ScrollArea } from '@/components/ui/scroll-area';

/* -------------------------------------------------------------------------- */
/*  Breadcrumbs (auto-generated from current route pathname)                  */
/* -------------------------------------------------------------------------- */

/** Map route segments to user-friendly labels */
const SEGMENT_LABELS: Record<string, string> = {
  app: 'Home',
  upload: 'Upload PDF',
  history: 'History',
  account: 'Account',
};

const Breadcrumbs = () => {
  const location = useLocation();
  const segments = location.pathname
    .replace(/\/$/, '')
    .split('/')
    .filter(Boolean);

  // Build cumulative paths: /app, /app/upload, etc.
  const crumbs = segments.map((seg, i) => ({
    label: SEGMENT_LABELS[seg] ?? seg.charAt(0).toUpperCase() + seg.slice(1),
    href: '/' + segments.slice(0, i + 1).join('/'),
  }));

  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm">
      {crumbs.map((crumb, i) => {
        const isLast = i === crumbs.length - 1;
        return (
          <span key={crumb.href} className="flex items-center gap-1.5">
            {i > 0 && (
              <ChevronRight className="h-3.5 w-3.5 text-muted-foreground/50" />
            )}
            {i === 0 ? (
              <Link
                to={crumb.href}
                className="flex items-center gap-1 text-muted-foreground transition-colors hover:text-foreground"
              >
                <Home className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{crumb.label}</span>
              </Link>
            ) : isLast ? (
              <span className="font-medium text-foreground">{crumb.label}</span>
            ) : (
              <Link
                to={crumb.href}
                className="text-muted-foreground transition-colors hover:text-foreground"
              >
                {crumb.label}
              </Link>
            )}
          </span>
        );
      })}
    </nav>
  );
};

/* -------------------------------------------------------------------------- */
/*  Page Layout Container — full-width with horizontal padding only           */
/* -------------------------------------------------------------------------- */

export const PageLayoutContainer = (props: {
  children?: ReactNode;
  className?: string;
}) => {
  return (
    <div
      className={cn(
        'flex w-full min-w-0 flex-1 flex-col px-4 sm:px-6',
        props.className
      )}
    >
      {props.children}
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*  Top bar — breadcrumbs + optional end actions                              */
/* -------------------------------------------------------------------------- */

export const PageLayoutTopBar = (props: {
  children?: ReactNode;
  className?: string;
  endActions?: ReactNode;
}) => {
  return (
    <div
      className={cn(
        'z-10 flex h-16 min-w-0 items-center justify-between border-b border-border bg-card px-4 py-3 backdrop-blur-sm sm:px-6',
        props.className
      )}
    >
      <Breadcrumbs />
      <div className="flex items-center gap-2">
        {props.children}
        {props.endActions}
      </div>
    </div>
  );
};

/** @deprecated — use breadcrumbs instead (kept for backward compat) */
export const PageLayoutTopBarTitle = (props: {
  children?: ReactNode;
  className?: string;
}) => {
  return (
    <h1
      className={cn(
        'min-w-0 truncate text-base font-medium md:text-sm',
        props.className
      )}
    >
      {props.children}
    </h1>
  );
};

/* -------------------------------------------------------------------------- */
/*  Content area — scrollable, full-width                                     */
/* -------------------------------------------------------------------------- */

export const PageLayoutContent = (props: {
  children?: ReactNode;
  className?: string;
  containerClassName?: string;
}) => {
  return (
    <div className="relative flex flex-1 flex-col">
      <div className="absolute inset-0">
        <ScrollArea className="h-full">
          <div className={cn('flex flex-1 flex-col', props.className)}>
            <PageLayoutContainer
              className={cn('py-6', props.containerClassName)}
            >
              {props.children}
            </PageLayoutContainer>
          </div>
          <div className="h-safe-bottom w-full" />
        </ScrollArea>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*  Root page layout wrapper                                                  */
/* -------------------------------------------------------------------------- */

export const PageLayout = (props: {
  children?: ReactNode;
  className?: string;
}) => {
  return (
    <div className={cn('flex flex-1 flex-col', props.className)}>
      {props.children}
    </div>
  );
};
