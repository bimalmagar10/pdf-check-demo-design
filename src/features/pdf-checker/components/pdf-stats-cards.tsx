/**
 * Dashboard statistics grid.
 *
 * Flat grid cells — no borders, shadows, or accents.
 * Each cell stacks: label → icon → count → optional trend.
 */

import {
  CheckCircle2,
  FileText,
  Loader2,
  ShieldCheck,
  AlertTriangle,
  Wrench,
  TrendingUp,
} from 'lucide-react';

import { cn } from '@/lib/tailwind/utils';

import type { PdfJobStats } from '@/features/pdf-checker/types';

interface StatCardProps {
  label: string;
  value: number;
  icon: React.ElementType;
  iconClassName?: string;
  trend?: string;
  className?: string;
}

const StatCard = ({
  label,
  value,
  icon: Icon,
  iconClassName,
  trend,
  className,
}: StatCardProps) => (
  <div
    className={cn(
      'flex flex-col items-start justify-center gap-3 rounded-none border border-gray-300 bg-white px-8 py-3 text-center transition-colors hover:bg-muted/60 dark:border-muted dark:bg-card',
      className
    )}
  >
    <p className="text-start text-xs font-bold tracking-wide text-muted-foreground uppercase sm:text-sm">
      {label}
    </p>
    <Icon className={cn('h-8 w-8', iconClassName ?? 'text-primary')} />
    <p className="pl-1 text-3xl font-medium tracking-tight text-foreground">
      {value.toLocaleString()}
    </p>
    {/* {trend && (
      <p className="flex items-center gap-1 text-xs text-emerald-600 dark:text-emerald-400">
        <TrendingUp className="h-3 w-3" />
        {trend}
      </p>
    )} */}
  </div>
);

interface PdfStatsCardsProps {
  stats: PdfJobStats;
  className?: string;
  cardClassName?: string;
}

export const PdfStatsCards = ({
  stats,
  className,
  cardClassName,
}: PdfStatsCardsProps) => {
  const completionRate =
    stats.totalUploads > 0
      ? Math.round((stats.completedJobs / stats.totalUploads) * 100)
      : 0;

  const fixRate =
    stats.totalIssuesFound > 0
      ? Math.round((stats.totalIssuesFixed / stats.totalIssuesFound) * 100)
      : 0;

  return (
    <div
      className={cn('grid h-full grid-cols-2 gap-0 sm:grid-cols-3', className)}
    >
      <StatCard
        label="Total Uploads"
        value={stats.totalUploads}
        icon={FileText}
        className={cardClassName}
      />
      <StatCard
        label="Completed"
        value={stats.completedJobs}
        icon={CheckCircle2}
        iconClassName="text-emerald-600 dark:text-emerald-400"
        trend={completionRate > 0 ? `${completionRate}% rate` : undefined}
        className={cardClassName}
      />
      <StatCard
        label="In Progress"
        value={stats.inProgressJobs}
        icon={Loader2}
        iconClassName="text-blue-600 dark:text-blue-400"
        className={cardClassName}
      />
      <StatCard
        label="Failed"
        value={stats.failedJobs}
        icon={AlertTriangle}
        iconClassName="text-red-600 dark:text-red-400"
        className={cardClassName}
      />
      <StatCard
        label="Issues Found"
        value={stats.totalIssuesFound}
        icon={ShieldCheck}
        iconClassName="text-amber-600 dark:text-amber-400"
        className={cardClassName}
      />
      <StatCard
        label="Issues Fixed"
        value={stats.totalIssuesFixed}
        icon={Wrench}
        iconClassName="text-emerald-600 dark:text-emerald-400"
        trend={fixRate > 0 ? `${fixRate}% fixed` : undefined}
        className={cardClassName}
      />
    </div>
  );
};
