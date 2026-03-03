/**
 * Card that shows the status and details of a single PDF job.
 *
 * Displays progress bars during upload/processing and
 * results (issues found/fixed) once completed.
 */

import {
  CheckCircle2,
  Clock,
  Download,
  FileText,
  Loader2,
  Trash2,
  XCircle,
} from 'lucide-react';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';

import { cn } from '@/lib/tailwind/utils';

import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';

import { PdfJobStatusBadge } from '@/features/pdf-checker/components/pdf-job-status-badge';
import { usePdfCheckerStore } from '@/features/pdf-checker/store';
import type { PdfJob } from '@/features/pdf-checker/types';
import { formatFileSize } from '@/features/pdf-checker/utils';

dayjs.extend(relativeTime);

interface PdfJobCardProps {
  job: PdfJob;
  className?: string;
}

export const PdfJobCard = ({ job, className }: PdfJobCardProps) => {
  const removeJob = usePdfCheckerStore((s) => s.removeJob);

  const isActive =
    job.status === 'uploading' ||
    job.status === 'queued' ||
    job.status === 'processing';

  const progress =
    job.status === 'uploading'
      ? job.uploadProgress
      : job.status === 'processing'
        ? job.processingProgress
        : job.status === 'completed'
          ? 100
          : 0;

  return (
    <div
      className={cn(
        'group flex flex-col gap-3 rounded-xl border bg-card p-4 transition-shadow hover:shadow-sm',
        className
      )}
    >
      {/* Header row */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-start gap-3">
          <div
            className={cn(
              'flex h-9 w-9 shrink-0 items-center justify-center rounded-lg',
              job.status === 'completed'
                ? 'bg-emerald-100 dark:bg-emerald-950/40'
                : job.status === 'failed'
                  ? 'bg-red-100 dark:bg-red-950/40'
                  : 'bg-primary/10'
            )}
          >
            {job.status === 'completed' ? (
              <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
            ) : job.status === 'failed' ? (
              <XCircle className="h-4 w-4 text-red-600 dark:text-red-400" />
            ) : isActive ? (
              <Loader2 className="h-4 w-4 animate-spin text-primary" />
            ) : (
              <FileText className="h-4 w-4 text-primary" />
            )}
          </div>

          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-foreground">
              {job.fileName}
            </p>
            <p className="mt-0.5 text-xs text-muted-foreground">
              {formatFileSize(job.fileSize)} &middot;{' '}
              {dayjs(job.createdAt).fromNow()}
            </p>
          </div>
        </div>

        <PdfJobStatusBadge status={job.status} />
      </div>

      {/* Progress bar (only when active) */}
      {isActive && (
        <div className="flex flex-col gap-1">
          <Progress value={progress} className="h-1.5" />
          <p className="text-2xs text-right text-muted-foreground">
            {job.status === 'uploading' && `Uploading… ${progress}%`}
            {job.status === 'queued' && 'Waiting in queue…'}
            {job.status === 'processing' && `Processing… ${progress}%`}
          </p>
        </div>
      )}

      {/* Results (when completed) */}
      {job.status === 'completed' && (
        <div className="flex items-center gap-4 rounded-lg bg-muted/50 px-3 py-2 text-xs">
          <div className="flex items-center gap-1.5">
            <span className="font-semibold text-foreground">
              {job.issuesFound}
            </span>
            <span className="text-muted-foreground">issues found</span>
          </div>
          <div className="h-3 w-px bg-border" />
          <div className="flex items-center gap-1.5">
            <span className="font-semibold text-emerald-600 dark:text-emerald-400">
              {job.issuesFixed}
            </span>
            <span className="text-muted-foreground">auto-fixed</span>
          </div>
        </div>
      )}

      {/* Error message */}
      {job.status === 'failed' && job.errorMessage && (
        <p className="rounded-lg bg-red-50 px-3 py-2 text-xs text-red-700 dark:bg-red-950/30 dark:text-red-400">
          {job.errorMessage}
        </p>
      )}

      {/* Actions */}
      <div className="flex items-center gap-2">
        {job.status === 'completed' && (
          <Button variant="secondary" size="sm" className="gap-1.5">
            <Download className="h-3.5 w-3.5" />
            Download
          </Button>
        )}

        {job.completedAt && (
          <span className="text-2xs ml-auto flex items-center gap-1 text-muted-foreground">
            <Clock className="h-3 w-3" />
            {dayjs(job.completedAt).format('MMM D, YYYY h:mm A')}
          </span>
        )}

        {(job.status === 'completed' || job.status === 'failed') && (
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={() => removeJob(job.id)}
            className="ml-auto text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100"
            aria-label="Remove job"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </Button>
        )}
      </div>
    </div>
  );
};
