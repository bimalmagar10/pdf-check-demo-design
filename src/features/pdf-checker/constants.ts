/**
 * Constants for the PDF Compliance Checker feature.
 *
 * Defines the available check categories with their labels,
 * descriptions, and icons for use in the UI.
 */

import type { PdfCheckCategory } from '@/features/pdf-checker/types';

export interface PdfCheckOption {
  value: PdfCheckCategory;
  label: string;
  description: string;
}

/** All supported PDF remediation categories */
export const PDF_CHECK_OPTIONS: PdfCheckOption[] = [
  {
    value: 'wcag-compliance',
    label: 'WCAG Compliance',
    description: 'Full WCAG 2.2 AA/AAA compliance scan and auto-fix.',
  },
  {
    value: 'alt-text',
    label: 'Alt Text Generation',
    description: 'Detect and generate missing image alt text.',
  },
  {
    value: 'heading-structure',
    label: 'Heading Structure',
    description: 'Validate and fix H1–H6 logical hierarchy.',
  },
  {
    value: 'color-contrast',
    label: 'Color & Contrast',
    description: 'Ensure WCAG-compliant contrast ratios on all content.',
  },
  {
    value: 'reading-order',
    label: 'Reading Order',
    description: 'Fix logical reading order for screen readers.',
  },
  {
    value: 'tagged-pdf',
    label: 'Tagged PDF',
    description: 'Add and validate structural tags for assistive tech.',
  },
  {
    value: 'metadata',
    label: 'Document Metadata',
    description: 'Fill in title, author, subject, and language metadata.',
  },
  {
    value: 'language',
    label: 'Language Detection',
    description: 'Detect and set the document language attribute.',
  },
];

/** Default categories pre-selected when uploading */
export const DEFAULT_CHECK_CATEGORIES: PdfCheckCategory[] = [
  'wcag-compliance',
  'alt-text',
  'heading-structure',
  'tagged-pdf',
];

/** Maximum file size in bytes (50 MB) */
export const MAX_FILE_SIZE_BYTES = 50 * 1024 * 1024;

/** Accepted MIME types for upload */
export const ACCEPTED_FILE_TYPES = {
  'application/pdf': ['.pdf'],
};

/** Human-readable max file size */
export const MAX_FILE_SIZE_LABEL = '50 MB';
