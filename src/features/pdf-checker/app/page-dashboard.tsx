/**
 * Dashboard page — the main landing page after login.
 *
 * Layout: stats grid (full width), then a 2-column split
 * (recent activity on the right), then active jobs below.
 */

import { useState, useEffect } from 'react';
import { Link } from '@tanstack/react-router';
import { ArrowRight, FileUp, History, Shield } from 'lucide-react';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';

import {
  PageLayout,
  PageLayoutContent,
  PageLayoutTopBar,
} from '@/layout/app/page-layout';

import { PdfJobCard } from '@/features/pdf-checker/components/pdf-job-card';
import { PdfRecentActivity } from '@/features/pdf-checker/components/pdf-recent-activity';
import { PdfStatsCards } from '@/features/pdf-checker/components/pdf-stats-cards';
import { usePdfCheckerStore } from '@/features/pdf-checker/store';
import { authClient } from '@/features/auth/client';

export const PageDashboard = () => {
  const jobs = usePdfCheckerStore((s) => s.jobs);
  const getStats = usePdfCheckerStore((s) => s.getStats);
  const stats = getStats();

  const session = authClient.useSession();
  const userName = session.data?.user?.name ?? 'there';

  const activeJobs = jobs.filter(
    (j) =>
      j.status === 'uploading' ||
      j.status === 'queued' ||
      j.status === 'processing'
  );

  // Simulate brief page load
  const [pageLoading, setPageLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setPageLoading(false), 500);
    return () => clearTimeout(t);
  }, []);

  if (pageLoading) {
    return (
      <PageLayout>
        <PageLayoutTopBar
          endActions={
            <Link to="/app/upload">
              <Button size="sm" className="gap-2">
                <FileUp className="h-3.5 w-3.5" />
                Upload PDF
              </Button>
            </Link>
          }
        />
        <PageLayoutContent>
          <div className="flex flex-1 items-center justify-center py-24">
            <div className="flex flex-col items-center gap-3">
              <Spinner className="h-8 w-8 text-primary" />
              <p className="text-sm text-muted-foreground">
                Loading dashboard…
              </p>
            </div>
          </div>
        </PageLayoutContent>
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      <PageLayoutTopBar
        endActions={
          <Link to="/app/upload">
            <Button size="sm" className="gap-2">
              <FileUp className="h-3.5 w-3.5" />
              Upload PDF
            </Button>
          </Link>
        }
      />

      <PageLayoutContent>
        <div className="flex flex-col gap-6">
          {/* Welcome */}
          <div>
            <h1 className="text-xl font-bold text-foreground sm:text-2xl">
              Welcome back, {userName}!
            </h1>
            <p className="text-sm text-muted-foreground">
              Here&apos;s an overview of your PDF accessibility checks.
            </p>
          </div>

          {/* Top section: Stats (2/3) + Recent Activity (1/3) */}
          <div className="grid grid-cols-1 gap-6 xl:grid-cols-4">
            {/* Left: stat cards in a 3-col grid */}
            <div className="xl:col-span-2">
              <PdfStatsCards stats={stats} />
            </div>

            {/* Right: recent activity */}
            <div className="xl:col-span-2">
              <Card className="h-full">
                <CardHeader className="border-b">
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2 text-base">
                      <History className="h-4 w-4 text-primary" />
                      Recent Activity
                    </CardTitle>
                    <Link to="/app/history">
                      <Button variant="ghost" size="sm" className="gap-1">
                        View all
                        <ArrowRight className="h-3 w-3" />
                      </Button>
                    </Link>
                  </div>
                </CardHeader>
                <CardContent className="p-4">
                  <PdfRecentActivity jobs={jobs} maxItems={6} />
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Active jobs — below the top section */}
          <Card>
            <CardHeader className="border-b">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2 text-base">
                    <Shield className="h-4 w-4 text-primary" />
                    Active Jobs
                  </CardTitle>
                  <CardDescription className="mt-1">
                    PDFs currently being processed for compliance.
                  </CardDescription>
                </div>
                <Link to="/app/upload">
                  <Button variant="secondary" size="sm" className="gap-1.5">
                    <FileUp className="h-3.5 w-3.5" />
                    New Upload
                  </Button>
                </Link>
              </div>
            </CardHeader>
            <CardContent className="p-4">
              {activeJobs.length > 0 ? (
                <div className="flex flex-col gap-3">
                  {activeJobs.map((job) => (
                    <PdfJobCard key={job.id} job={job} />
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center gap-2 py-10 text-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted">
                    <Shield className="h-6 w-6 text-muted-foreground/50" />
                  </div>
                  <p className="text-sm text-muted-foreground">
                    No active jobs right now.
                  </p>
                  <Link to="/app/upload">
                    <Button variant="ghost" size="sm" className="gap-1.5">
                      Upload a PDF
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Button>
                  </Link>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </PageLayoutContent>
    </PageLayout>
  );
};
