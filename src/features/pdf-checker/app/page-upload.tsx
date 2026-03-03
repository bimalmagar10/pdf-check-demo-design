/**
 * Upload page — allows users to upload multiple PDFs and select remediation options.
 *
 * Full-width layout with breadcrumbs, upload zone, and live job status.
 */

import { useState, useEffect } from 'react';
import { CheckCircle2 } from 'lucide-react';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

import {
  PageLayout,
  PageLayoutContent,
  PageLayoutTopBar,
} from '@/layout/app/page-layout';

import { Spinner } from '@/components/ui/spinner';

import { PdfJobCard } from '@/features/pdf-checker/components/pdf-job-card';
import { PdfUploadZone } from '@/features/pdf-checker/components/pdf-upload-zone';
import { usePdfCheckerStore } from '@/features/pdf-checker/store';

export const PageUpload = () => {
  const jobs = usePdfCheckerStore((s) => s.jobs);
  const [createdJobIds, setCreatedJobIds] = useState<string[]>([]);

  // Show all active + recently created jobs for immediate feedback
  const relevantJobs = jobs.filter(
    (j) =>
      j.status === 'uploading' ||
      j.status === 'queued' ||
      j.status === 'processing' ||
      createdJobIds.includes(j.id)
  );

  const handleJobCreated = (jobId: string) => {
    setCreatedJobIds((prev) => [...prev, jobId]);
  };

  // Simulate brief page load
  const [pageLoading, setPageLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setPageLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  if (pageLoading) {
    return (
      <PageLayout>
        <PageLayoutTopBar />
        <PageLayoutContent>
          <div className="flex flex-1 items-center justify-center py-24">
            <div className="flex flex-col items-center gap-3">
              <Spinner className="h-8 w-8 text-primary" />
              <p className="text-sm text-muted-foreground">Loading…</p>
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
          {/* Upload card */}
          <Card>
            <CardHeader className="border-b">
              <CardTitle className="text-base">
                Upload & Remediate PDFs
              </CardTitle>
              <CardDescription>
                Select one or more PDF documents and choose which accessibility
                checks to run. Remediated versions will be available for
                download once processing completes.
              </CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <PdfUploadZone onJobCreated={handleJobCreated} />
            </CardContent>
          </Card>

          {/* Active jobs */}
          {relevantJobs.length > 0 && (
            <Card>
              <CardHeader className="border-b">
                <CardTitle className="flex items-center gap-2 text-base">
                  <CheckCircle2 className="h-4 w-4 text-primary" />
                  Current Jobs ({relevantJobs.length})
                </CardTitle>
                <CardDescription>
                  Track your uploads in real-time below.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-3 p-4">
                {relevantJobs.map((job) => (
                  <PdfJobCard key={job.id} job={job} />
                ))}
              </CardContent>
            </Card>
          )}
        </div>
      </PageLayoutContent>
    </PageLayout>
  );
};
