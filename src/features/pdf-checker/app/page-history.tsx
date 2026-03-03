/**
 * History page — displays all past PDF remediation jobs.
 *
 * Full-width layout: stats grid on top, custom line-tabs with sliding
 * bottom border, and paginated table powered by @tanstack/react-table.
 */

import { useState, useRef, useEffect, useCallback, useMemo } from 'react';

import { cn } from '@/lib/tailwind/utils';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Spinner } from '@/components/ui/spinner';

import {
  PageLayout,
  PageLayoutContent,
  PageLayoutTopBar,
} from '@/layout/app/page-layout';

import { PdfHistoryTable } from '@/features/pdf-checker/components/pdf-history-table';
import { PdfStatsCards } from '@/features/pdf-checker/components/pdf-stats-cards';
import { usePdfCheckerStore } from '@/features/pdf-checker/store';
import type { PdfJobStatus } from '@/features/pdf-checker/types';

/* -------------------------------------------------------------------------- */
/*  Tab types                                                                 */
/* -------------------------------------------------------------------------- */

type FilterTab = 'all' | PdfJobStatus;

interface TabDef {
  value: FilterTab;
  label: string;
  count: number;
}

/* -------------------------------------------------------------------------- */
/*  Sliding-line tabs component                                               */
/* -------------------------------------------------------------------------- */

const SlidingTabs = ({
  tabs,
  value,
  onChange,
}: {
  tabs: TabDef[];
  value: FilterTab;
  onChange: (v: FilterTab) => void;
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [indicator, setIndicator] = useState({ left: 0, width: 0 });

  const updateIndicator = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;
    const activeBtn = container.querySelector<HTMLButtonElement>(
      `[data-tab-value="${value}"]`
    );
    if (activeBtn) {
      setIndicator({
        left: activeBtn.offsetLeft,
        width: activeBtn.offsetWidth,
      });
    }
  }, [value]);

  useEffect(() => {
    updateIndicator();
    // Recalculate on resize
    window.addEventListener('resize', updateIndicator);
    return () => window.removeEventListener('resize', updateIndicator);
  }, [updateIndicator]);

  return (
    <div className="relative" ref={containerRef}>
      <div className="flex gap-1 border-b border-border">
        {tabs.map((tab) => (
          <Button
            key={tab.value}
            variant="ghost"
            type="button"
            data-tab-value={tab.value}
            onClick={() => onChange(tab.value)}
            className={cn(
              'relative h-auto cursor-pointer rounded-none px-4 py-2.5 text-sm font-medium shadow-none transition-colors hover:bg-transparent',
              value === tab.value
                ? 'text-foreground'
                : 'text-muted-foreground hover:text-foreground'
            )}
          >
            {tab.label}
            <span
              className={cn(
                'ml-1.5 inline-flex min-w-[1.25rem] items-center justify-center rounded-full px-1 py-0 text-[10px] font-semibold',
                value === tab.value
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground'
              )}
            >
              {tab.count}
            </span>
          </Button>
        ))}
      </div>
      {/* Sliding bottom indicator */}
      <div
        className="absolute bottom-0 h-0.5 rounded-full bg-primary transition-all duration-300 ease-in-out"
        style={{ left: indicator.left, width: indicator.width }}
      />
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*  Page component                                                            */
/* -------------------------------------------------------------------------- */

export const PageHistory = () => {
  const jobs = usePdfCheckerStore((s) => s.jobs);
  const getStats = usePdfCheckerStore((s) => s.getStats);
  const stats = getStats();

  const [activeTab, setActiveTab] = useState<FilterTab>('all');

  // Simulate brief page load
  const [pageLoading, setPageLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setPageLoading(false), 500);
    return () => clearTimeout(t);
  }, []);

  const filteredJobs = useMemo(
    () =>
      activeTab === 'all' ? jobs : jobs.filter((j) => j.status === activeTab),
    [jobs, activeTab]
  );

  const tabDefs: TabDef[] = [
    { value: 'all', label: 'All', count: jobs.length },
    { value: 'completed', label: 'Completed', count: stats.completedJobs },
    { value: 'processing', label: 'In Progress', count: stats.inProgressJobs },
    { value: 'failed', label: 'Failed', count: stats.failedJobs },
  ];

  if (pageLoading) {
    return (
      <PageLayout>
        <PageLayoutTopBar />
        <PageLayoutContent>
          <div className="flex flex-1 items-center justify-center py-24">
            <div className="flex flex-col items-center gap-3">
              <Spinner className="h-8 w-8 text-primary" />
              <p className="text-sm text-muted-foreground">Loading history…</p>
            </div>
          </div>
        </PageLayoutContent>
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      <PageLayoutTopBar />

      <PageLayoutContent>
        <div className="flex flex-col gap-6">
          {/* Stats overview */}
          <PdfStatsCards stats={stats} cardClassName="px-8 py-10" />

          {/* Table card with sliding tabs */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Job History</CardTitle>
              <CardDescription>
                Browse all your PDF accessibility check results.
              </CardDescription>
            </CardHeader>

            {/* Sliding-line tabs */}
            <div className="px-6">
              <SlidingTabs
                tabs={tabDefs}
                value={activeTab}
                onChange={setActiveTab}
              />
            </div>

            <CardContent className="p-4 pt-5">
              <PdfHistoryTable jobs={filteredJobs} />
            </CardContent>
          </Card>
        </div>
      </PageLayoutContent>
    </PageLayout>
  );
};
