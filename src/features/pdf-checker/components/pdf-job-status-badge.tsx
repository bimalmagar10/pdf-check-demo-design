/**
 * Status badge component for PDF jobs.
 *
 * Displays a coloured dot + label for a given `PdfJobStatus`.
 */

import { cn } from '@/lib/tailwind/utils';

import type { PdfJobStatus } from '@/features/pdf-checker/types';
import { getStatusColor, getStatusLabel } from '@/features/pdf-checker/utils';

interface PdfJobStatusBadgeProps {
  status: PdfJobStatus;
  className?: string;
}

export const PdfJobStatusBadge = ({
  status,
  className,
}: PdfJobStatusBadgeProps) => {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium',
        status === 'completed' &&
          'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-400',
        status === 'failed' &&
          'border-red-200 bg-red-50 text-red-700 dark:border-red-800 dark:bg-red-950/40 dark:text-red-400',
        status === 'processing' &&
          'border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-800 dark:bg-blue-950/40 dark:text-blue-400',
        status === 'uploading' &&
          'border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-800 dark:bg-blue-950/40 dark:text-blue-400',
        status === 'queued' &&
          'border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-400',
        className
      )}
    >
      <span
        className={cn(
          'inline-block h-1.5 w-1.5 rounded-full',
          getStatusColor(status),
          (status === 'processing' || status === 'uploading') && 'animate-pulse'
        )}
      />
      {getStatusLabel(status)}
    </span>
  );
};
