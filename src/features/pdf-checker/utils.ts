/**
 * Utility helpers for the PDF Checker feature.
 */

import type { PdfJobStatus } from '@/features/pdf-checker/types';

/**
 * Format bytes into a human-readable string.
 * @example formatFileSize(1048576) → "1.00 MB"
 */
export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 B';
  const units = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(1024));
  const size = bytes / Math.pow(1024, i);
  return `${size.toFixed(i === 0 ? 0 : 2)} ${units[i] ?? 'B'}`;
}

/**
 * Map a job status to a user-friendly label.
 */
export function getStatusLabel(status: PdfJobStatus): string {
  const labels: Record<PdfJobStatus, string> = {
    uploading: 'Uploading',
    queued: 'Queued',
    processing: 'Processing',
    completed: 'Completed',
    failed: 'Failed',
  };
  return labels[status];
}

/**
 * Map a job status to a dot colour class for badges.
 */
export function getStatusColor(status: PdfJobStatus): string {
  const colors: Record<PdfJobStatus, string> = {
    uploading: 'bg-blue-500',
    queued: 'bg-amber-500',
    processing: 'bg-blue-500',
    completed: 'bg-emerald-500',
    failed: 'bg-red-500',
  };
  return colors[status];
}
