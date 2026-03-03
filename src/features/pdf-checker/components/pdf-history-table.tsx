/**
 * History table for PDF jobs — built with @tanstack/react-table.
 *
 * Features: sortable columns, client-side pagination, loading skeleton,
 * row actions (download / remove), and page size selector.
 */

import { useState, useEffect, useMemo } from 'react';
import {
  useReactTable,
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  flexRender,
  type ColumnDef,
  type SortingState,
} from '@tanstack/react-table';
import {
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Clock,
  Download,
  FileText,
  MoreHorizontal,
  Trash2,
} from 'lucide-react';
import dayjs from 'dayjs';

import { cn } from '@/lib/tailwind/utils';

import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Spinner } from '@/components/ui/spinner';

import { PdfJobStatusBadge } from '@/features/pdf-checker/components/pdf-job-status-badge';
import { PDF_CHECK_OPTIONS } from '@/features/pdf-checker/constants';
import { usePdfCheckerStore } from '@/features/pdf-checker/store';
import type { PdfJob } from '@/features/pdf-checker/types';
import { formatFileSize } from '@/features/pdf-checker/utils';

/** Map category value → label */
const categoryLabels = Object.fromEntries(
  PDF_CHECK_OPTIONS.map((o) => [o.value, o.label])
);

/* -------------------------------------------------------------------------- */
/*  Column definitions                                                        */
/* -------------------------------------------------------------------------- */

const buildColumns = (removeJob: (id: string) => void): ColumnDef<PdfJob>[] => [
  {
    accessorKey: 'fileName',
    header: 'File',
    size: 280,
    cell: ({ row }) => (
      <div className="flex items-center gap-2.5">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
          <FileText className="h-4 w-4 text-primary/70" />
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-medium">
            {row.original.fileName}
          </p>
          <p className="text-2xs text-muted-foreground">
            {formatFileSize(row.original.fileSize)}
          </p>
        </div>
      </div>
    ),
  },
  {
    accessorKey: 'categories',
    header: 'Categories',
    enableSorting: false,
    cell: ({ row }) => (
      <div className="flex flex-wrap gap-1">
        {row.original.categories.slice(0, 2).map((cat) => (
          <span
            key={cat}
            className="text-2xs rounded-md bg-muted px-1.5 py-0.5 text-muted-foreground"
          >
            {categoryLabels[cat] ?? cat}
          </span>
        ))}
        {row.original.categories.length > 2 && (
          <span className="text-2xs rounded-md bg-muted px-1.5 py-0.5 text-muted-foreground">
            +{row.original.categories.length - 2}
          </span>
        )}
      </div>
    ),
  },
  {
    accessorKey: 'status',
    header: 'Status',
    cell: ({ row }) => <PdfJobStatusBadge status={row.original.status} />,
  },
  {
    accessorKey: 'issuesFound',
    header: ({ column }) => (
      <Button
        variant="ghost"
        size="sm"
        type="button"
        className="-ml-3 h-auto gap-1 px-2 py-1 text-xs font-medium"
        onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
      >
        Issues
        <ArrowUpDown className="h-3 w-3" />
      </Button>
    ),
    cell: ({ row }) => (
      <span className="text-sm">{row.original.issuesFound ?? '—'}</span>
    ),
  },
  {
    accessorKey: 'issuesFixed',
    header: 'Fixed',
    cell: ({ row }) => (
      <span className="text-sm">{row.original.issuesFixed ?? '—'}</span>
    ),
  },
  {
    accessorKey: 'createdAt',
    header: ({ column }) => (
      <Button
        variant="ghost"
        size="sm"
        type="button"
        className="-ml-3 h-auto gap-1 px-2 py-1 text-xs font-medium"
        onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
      >
        Date
        <ArrowUpDown className="h-3 w-3" />
      </Button>
    ),
    cell: ({ row }) => (
      <span className="flex items-center gap-1 text-xs text-muted-foreground">
        <Clock className="h-3 w-3" />
        {dayjs(row.original.createdAt).format('MMM D, YYYY')}
      </span>
    ),
  },
  {
    id: 'actions',
    header: '',
    size: 48,
    cell: ({ row }) => (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon-sm">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          {row.original.status === 'completed' && (
            <DropdownMenuItem>
              <Download className="mr-2 h-4 w-4" />
              Download
            </DropdownMenuItem>
          )}
          <DropdownMenuItem
            onClick={() => removeJob(row.original.id)}
            className="text-red-600 dark:text-red-400"
          >
            <Trash2 className="mr-2 h-4 w-4" />
            Remove
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    ),
  },
];

/* -------------------------------------------------------------------------- */
/*  Skeleton row for loading state                                            */
/* -------------------------------------------------------------------------- */

const SkeletonRow = ({ cols }: { cols: number }) => (
  <TableRow>
    {Array.from({ length: cols }).map((_, i) => (
      <TableCell key={i}>
        <div className="h-4 w-3/4 animate-pulse rounded bg-muted" />
      </TableCell>
    ))}
  </TableRow>
);

/* -------------------------------------------------------------------------- */
/*  Table component                                                           */
/* -------------------------------------------------------------------------- */

interface PdfHistoryTableProps {
  jobs: PdfJob[];
  className?: string;
}

export const PdfHistoryTable = ({ jobs, className }: PdfHistoryTableProps) => {
  const removeJob = usePdfCheckerStore((s) => s.removeJob);
  const clearHistory = usePdfCheckerStore((s) => s.clearHistory);

  // Brief loading skeleton only on initial mount
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setIsLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  const [sorting, setSorting] = useState<SortingState>([]);

  const columns = useMemo(() => buildColumns(removeJob), [removeJob]);

  const table = useReactTable({
    data: jobs,
    columns,
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: {
      pagination: { pageSize: 8 },
    },
  });

  if (jobs.length === 0 && !isLoading) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed py-16 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted">
          <FileText className="h-6 w-6 text-muted-foreground" />
        </div>
        <div>
          <p className="text-sm font-medium text-foreground">No history yet</p>
          <p className="mt-0.5 text-xs text-muted-foreground">
            Upload a PDF to get started — results will appear here.
          </p>
        </div>
      </div>
    );
  }

  const pageCount = table.getPageCount();
  const currentPage = table.getState().pagination.pageIndex;

  return (
    <div className={cn('flex flex-col gap-4', className)}>
      {/* Header bar */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          {isLoading ? (
            <span className="flex items-center gap-2">
              <Spinner className="h-3.5 w-3.5" /> Loading…
            </span>
          ) : (
            <>
              Showing{' '}
              <span className="font-medium text-foreground">
                {table.getRowModel().rows.length}
              </span>{' '}
              of{' '}
              <span className="font-medium text-foreground">{jobs.length}</span>{' '}
              records
            </>
          )}
        </p>
        {jobs.length > 0 && (
          <Button
            variant="ghost"
            size="sm"
            onClick={clearHistory}
            className="text-muted-foreground"
          >
            <Trash2 className="mr-1.5 h-3.5 w-3.5" />
            Clear all
          </Button>
        )}
      </div>

      {/* Desktop table */}
      <div className="hidden overflow-hidden rounded-xl border md:block">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((hg) => (
              <TableRow key={hg.id} className="bg-muted/40">
                {hg.headers.map((header) => (
                  <TableHead key={header.id}>
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {isLoading
              ? Array.from({ length: 5 }).map((_, i) => (
                  <SkeletonRow key={i} cols={columns.length} />
                ))
              : table.getRowModel().rows.map((row) => (
                  <TableRow key={row.id}>
                    {row.getVisibleCells().map((cell) => (
                      <TableCell key={cell.id}>
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext()
                        )}
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
          </TableBody>
        </Table>
      </div>

      {/* Mobile cards */}
      <div className="flex flex-col gap-2 md:hidden">
        {isLoading ? (
          <div className="flex items-center justify-center py-10">
            <Spinner className="h-6 w-6 text-muted-foreground" />
          </div>
        ) : (
          table.getRowModel().rows.map((row) => {
            const job = row.original;
            return (
              <div
                key={job.id}
                className="flex items-center gap-3 rounded-xl border bg-card p-3"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <FileText className="h-4 w-4 text-primary" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{job.fileName}</p>
                  <div className="text-2xs mt-0.5 flex items-center gap-2 text-muted-foreground">
                    <span>{formatFileSize(job.fileSize)}</span>
                    <span>&middot;</span>
                    <span>{dayjs(job.createdAt).fromNow()}</span>
                  </div>
                </div>
                <PdfJobStatusBadge status={job.status} />
              </div>
            );
          })
        )}
      </div>

      {/* Pagination */}
      {jobs.length > 0 && (
        <div className="flex items-center justify-between border-t pt-4">
          <p className="text-xs text-muted-foreground">
            Page {currentPage + 1} of {pageCount}
          </p>

          {pageCount > 1 && (
            <div className="flex items-center gap-1">
              <Button
                variant="ghost"
                size="icon-sm"
                onClick={() => table.setPageIndex(0)}
                disabled={!table.getCanPreviousPage() || isLoading}
                aria-label="First page"
              >
                <ChevronsLeft className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon-sm"
                onClick={() => table.previousPage()}
                disabled={!table.getCanPreviousPage() || isLoading}
                aria-label="Previous page"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>

              {/* Page number buttons */}
              {Array.from({ length: Math.min(pageCount, 5) }).map((_, i) => {
                let pageIdx: number;
                if (pageCount <= 5) {
                  pageIdx = i;
                } else if (currentPage < 3) {
                  pageIdx = i;
                } else if (currentPage > pageCount - 4) {
                  pageIdx = pageCount - 5 + i;
                } else {
                  pageIdx = currentPage - 2 + i;
                }
                return (
                  <Button
                    key={pageIdx}
                    variant={pageIdx === currentPage ? 'default' : 'ghost'}
                    size="icon-sm"
                    onClick={() => {
                      table.setPageIndex(pageIdx);
                    }}
                    disabled={isLoading}
                    className="min-w-[2rem] text-xs"
                  >
                    {pageIdx + 1}
                  </Button>
                );
              })}

              <Button
                variant="ghost"
                size="icon-sm"
                onClick={() => table.nextPage()}
                disabled={!table.getCanNextPage() || isLoading}
                aria-label="Next page"
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon-sm"
                onClick={() => table.setPageIndex(pageCount - 1)}
                disabled={!table.getCanNextPage() || isLoading}
                aria-label="Last page"
              >
                <ChevronsRight className="h-4 w-4" />
              </Button>
            </div>
          )}

          {/* Rows per page — always visible */}
          <div className="hidden items-center gap-2 sm:flex">
            <span className="text-xs text-muted-foreground">Rows</span>
            <select
              className="h-8 rounded-md border bg-background px-2 text-xs"
              value={table.getState().pagination.pageSize}
              onChange={(e) => table.setPageSize(Number(e.target.value))}
            >
              {[5, 8, 10, 20, 50].map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}
    </div>
  );
};
