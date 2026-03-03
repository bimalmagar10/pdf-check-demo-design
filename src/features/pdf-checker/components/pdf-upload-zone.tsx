/**
 * PDF Upload Zone component — supports multiple files.
 *
 * Provides a drag-and-drop area (and click-to-browse) for uploading
 * multiple PDF files, along with category selection for remediation checks.
 * Shows per-file status before and after submission.
 */

import { useRef, useState, type DragEvent, type ChangeEvent } from 'react';
import { FileUp, X, FileText } from 'lucide-react';

import { cn } from '@/lib/tailwind/utils';

import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';

import {
  DEFAULT_CHECK_CATEGORIES,
  MAX_FILE_SIZE_BYTES,
  MAX_FILE_SIZE_LABEL,
  PDF_CHECK_OPTIONS,
} from '@/features/pdf-checker/constants';
import { usePdfCheckerStore } from '@/features/pdf-checker/store';
import type { PdfCheckCategory } from '@/features/pdf-checker/types';
import { formatFileSize } from '@/features/pdf-checker/utils';

interface PdfUploadZoneProps {
  /** Called after each job is successfully queued */
  onJobCreated?: (jobId: string) => void;
  className?: string;
}

interface SelectedFileEntry {
  file: File;
  error?: string;
}

export const PdfUploadZone = ({
  onJobCreated,
  className,
}: PdfUploadZoneProps) => {
  const addJob = usePdfCheckerStore((s) => s.addJob);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState<SelectedFileEntry[]>([]);
  const [categories, setCategories] = useState<PdfCheckCategory[]>(
    DEFAULT_CHECK_CATEGORIES
  );

  /* ----------------------------- File handlers ----------------------------- */

  const validateFile = (file: File): SelectedFileEntry => {
    if (file.type !== 'application/pdf') {
      return { file, error: 'Not a PDF file' };
    }
    if (file.size > MAX_FILE_SIZE_BYTES) {
      return { file, error: `Exceeds ${MAX_FILE_SIZE_LABEL} limit` };
    }
    return { file };
  };

  const addFiles = (files: FileList | File[]) => {
    const newEntries = Array.from(files).map(validateFile);
    setSelectedFiles((prev) => {
      // Prevent duplicates by name+size
      const existing = new Set(
        prev.map((e) => `${e.file.name}:${e.file.size}`)
      );
      const unique = newEntries.filter(
        (e) => !existing.has(`${e.file.name}:${e.file.size}`)
      );
      return [...prev, ...unique];
    });
  };

  const handleDragOver = (e: DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files.length > 0) addFiles(e.dataTransfer.files);
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) addFiles(e.target.files);
    e.target.value = '';
  };

  const removeFile = (index: number) => {
    setSelectedFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const clearAll = () => setSelectedFiles([]);

  /* ----------------------------- Category toggle ---------------------------- */

  const toggleCategory = (cat: PdfCheckCategory) => {
    setCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  /* ------------------------------ Submit ------------------------------ */

  const validFiles = selectedFiles.filter((e) => !e.error);

  const handleSubmit = () => {
    if (validFiles.length === 0 || categories.length === 0) return;

    for (const entry of validFiles) {
      const jobId = addJob(entry.file.name, entry.file.size, categories);
      onJobCreated?.(jobId);
    }

    setSelectedFiles([]);
    setCategories(DEFAULT_CHECK_CATEGORIES);
  };

  /* -------------------------------- Render -------------------------------- */

  return (
    <div className={cn('flex flex-col gap-6', className)}>
      {/* Drop zone */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') fileInputRef.current?.click();
        }}
        className={cn(
          'relative flex cursor-pointer flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed px-6 py-12 text-center transition-colors',
          isDragging
            ? 'border-primary bg-primary/5'
            : 'border-border hover:border-primary/50 hover:bg-muted/40',
          selectedFiles.length > 0 && 'border-primary/40 bg-primary/5'
        )}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,application/pdf"
          multiple
          onChange={handleFileChange}
          className="hidden"
          aria-label="Upload PDF files"
        />

        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
          <FileUp className="h-6 w-6 text-primary" />
        </div>

        <p className="text-sm font-medium text-foreground">
          Drag & drop your PDFs here, or{' '}
          <span className="text-primary underline underline-offset-2">
            browse
          </span>
        </p>
        <p className="text-xs text-muted-foreground">
          PDF files only, up to {MAX_FILE_SIZE_LABEL} each &middot; Multiple
          files supported
        </p>
      </div>

      {/* Selected files list */}
      {selectedFiles.length > 0 && (
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-foreground">
              Selected Files ({selectedFiles.length})
            </p>
            <Button
              variant="ghost"
              size="sm"
              onClick={(e) => {
                e.stopPropagation();
                clearAll();
              }}
              className="text-muted-foreground"
            >
              Clear all
            </Button>
          </div>
          <div className="divide-y divide-border rounded-lg border">
            {selectedFiles.map((entry, i) => (
              <div
                key={`${entry.file.name}-${i}`}
                className="flex items-center gap-3 px-3 py-2.5"
              >
                <FileText
                  className={cn(
                    'h-4 w-4 shrink-0',
                    entry.error ? 'text-red-500' : 'text-primary'
                  )}
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-foreground">
                    {entry.file.name}
                  </p>
                  {entry.error ? (
                    <p className="text-xs text-red-600 dark:text-red-400">
                      {entry.error}
                    </p>
                  ) : (
                    <p className="text-xs text-muted-foreground">
                      {formatFileSize(entry.file.size)}
                    </p>
                  )}
                </div>
                <Button
                  variant="ghost"
                  size="icon-xs"
                  type="button"
                  onClick={() => removeFile(i)}
                  className="rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"
                  aria-label={`Remove ${entry.file.name}`}
                >
                  <X className="h-3.5 w-3.5" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Category selection */}
      <div>
        <h3 className="mb-3 text-sm font-semibold text-foreground">
          Remediation Options
        </h3>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {PDF_CHECK_OPTIONS.map((opt) => (
            <label
              key={opt.value}
              className={cn(
                'flex cursor-pointer items-start gap-3 rounded-lg border p-3 transition-colors',
                categories.includes(opt.value)
                  ? 'border-primary/40 bg-primary/5'
                  : 'border-border hover:border-primary/20 hover:bg-muted/30'
              )}
            >
              <Checkbox
                checked={categories.includes(opt.value)}
                onCheckedChange={() => toggleCategory(opt.value)}
                className="mt-0.5"
              />
              <div className="min-w-0">
                <p className="text-sm leading-tight font-medium text-foreground">
                  {opt.label}
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                  {opt.description}
                </p>
              </div>
            </label>
          ))}
        </div>
      </div>

      {/* Submit */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          {validFiles.length} file{validFiles.length !== 1 ? 's' : ''} ready to
          upload
        </p>
        <Button
          onClick={handleSubmit}
          disabled={validFiles.length === 0 || categories.length === 0}
          size="lg"
        >
          <FileUp className="mr-2 h-4 w-4" />
          Upload{' '}
          {validFiles.length > 1 ? `${validFiles.length} Files` : '& Remediate'}
        </Button>
      </div>
    </div>
  );
};
