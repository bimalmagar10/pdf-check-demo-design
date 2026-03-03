/**
 * Recent activity feed component for the dashboard.
 *
 * Shows the latest N job entries with status badge and time.
 */

import { Link } from '@tanstack/react-router';
import { ArrowRight, FileText } from 'lucide-react';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';

import { cn } from '@/lib/tailwind/utils';

import { Button } from '@/components/ui/button';

import { PdfJobStatusBadge } from '@/features/pdf-checker/components/pdf-job-status-badge';
import type { PdfJob } from '@/features/pdf-checker/types';
import { formatFileSize } from '@/features/pdf-checker/utils';

dayjs.extend(relativeTime);

interface PdfRecentActivityProps {
  jobs: PdfJob[];
  /** Maximum number of jobs to display */
  maxItems?: number;
  className?: string;
}

export const PdfRecentActivity = ({
  jobs,
  maxItems = 5,
  className,
}: PdfRecentActivityProps) => {
  const displayedJobs = jobs.slice(0, maxItems);

  if (displayedJobs.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-2 py-10 text-center">
        <FileText className="h-8 w-8 text-muted-foreground/40" />
        <p className="text-sm text-muted-foreground">
          No recent activity. Upload a PDF to get started.
        </p>
      </div>
    );
  }

  return (
    <div className={cn('flex flex-col', className)}>
      <div className="divide-y divide-border">
        {displayedJobs.map((job) => (
          <div
            key={job.id}
            className="flex items-center gap-3 px-1 py-3 first:pt-0 last:pb-0"
          >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
              <FileText className="h-4 w-4 text-primary/70" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-foreground">
                {job.fileName}
              </p>
              <p className="text-2xs text-muted-foreground">
                {formatFileSize(job.fileSize)} &middot;{' '}
                {dayjs(job.createdAt).fromNow()}
              </p>
            </div>
            <PdfJobStatusBadge status={job.status} />
          </div>
        ))}
      </div>

      {/* {jobs.length > maxItems && (
        <div className="mt-3 border-t pt-3">
          <Link to="/app/history">
            <Button variant="ghost" size="sm" className="w-full gap-1.5">
              View all history
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </Link>
        </div>
      )} */}
    </div>
  );
};
