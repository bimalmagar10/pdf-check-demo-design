/**
 * Types for the PDF Compliance Checker feature.
 *
 * These types define the shape of PDF jobs, remediation options,
 * and associated metadata used throughout the application.
 */

/** Available PDF remediation/check categories */
export type PdfCheckCategory =
  | 'wcag-compliance'
  | 'alt-text'
  | 'heading-structure'
  | 'color-contrast'
  | 'reading-order'
  | 'tagged-pdf'
  | 'metadata'
  | 'language';

/** Status of a PDF remediation job */
export type PdfJobStatus =
  | 'uploading'
  | 'queued'
  | 'processing'
  | 'completed'
  | 'failed';

/** A single PDF compliance check job */
export interface PdfJob {
  /** Unique identifier for the job */
  id: string;
  /** Original file name */
  fileName: string;
  /** File size in bytes */
  fileSize: number;
  /** Selected remediation categories */
  categories: PdfCheckCategory[];
  /** Current job status */
  status: PdfJobStatus;
  /** Upload progress (0-100) */
  uploadProgress: number;
  /** Processing progress (0-100) */
  processingProgress: number;
  /** ISO timestamp of when the job was created */
  createdAt: string;
  /** ISO timestamp of when the job completed */
  completedAt: string | null;
  /** Number of issues found */
  issuesFound: number | null;
  /** Number of issues auto-remediated */
  issuesFixed: number | null;
  /** URL or blob URL to download the remediated PDF (simulated) */
  remediatedFileUrl: string | null;
  /** Optional error message */
  errorMessage: string | null;
}

/** Summary statistics for the dashboard */
export interface PdfJobStats {
  totalUploads: number;
  completedJobs: number;
  inProgressJobs: number;
  failedJobs: number;
  totalIssuesFound: number;
  totalIssuesFixed: number;
}
