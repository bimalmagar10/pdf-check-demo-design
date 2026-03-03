/**
 * Zustand store for managing PDF compliance check jobs.
 *
 * Persists jobs to localStorage so history survives page reloads.
 * When backend integration is ready, replace the simulation logic
 * in `addJob` with actual API calls to the FastAPI service.
 */

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import type {
  PdfCheckCategory,
  PdfJob,
  PdfJobStats,
  PdfJobStatus,
} from '@/features/pdf-checker/types';

/* -------------------------------------------------------------------------- */
/*                               Helpers                                      */
/* -------------------------------------------------------------------------- */

const generateId = (): string =>
  `pdf-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;

/**
 * Simulate the upload → processing → completed pipeline.
 * Replace this entirely with real API calls when connecting to FastAPI.
 */
const simulateJobPipeline = (
  jobId: string,
  updateJob: (id: string, patch: Partial<PdfJob>) => void
) => {
  // Phase 1: Upload progress (0 → 100 in ~1.5s)
  let uploadProgress = 0;
  const uploadInterval = setInterval(() => {
    uploadProgress = Math.min(uploadProgress + 20, 100);
    updateJob(jobId, { uploadProgress });
    if (uploadProgress >= 100) {
      clearInterval(uploadInterval);
      updateJob(jobId, { status: 'queued' });

      // Phase 2: Short queue delay
      setTimeout(() => {
        updateJob(jobId, { status: 'processing', processingProgress: 0 });

        // Phase 3: Processing progress (0 → 100 in ~3s)
        let processingProgress = 0;
        const processInterval = setInterval(() => {
          processingProgress = Math.min(
            processingProgress + Math.floor(Math.random() * 15) + 5,
            100
          );
          updateJob(jobId, { processingProgress });

          if (processingProgress >= 100) {
            clearInterval(processInterval);

            // Simulate random results
            const issuesFound = Math.floor(Math.random() * 30) + 3;
            const issuesFixed = issuesFound - Math.floor(Math.random() * 5);

            updateJob(jobId, {
              status: 'completed',
              completedAt: new Date().toISOString(),
              issuesFound,
              issuesFixed,
              remediatedFileUrl: '#remediated', // placeholder
            });
          }
        }, 400);
      }, 800);
    }
  }, 300);
};

/* -------------------------------------------------------------------------- */
/*                                Store shape                                 */
/* -------------------------------------------------------------------------- */

interface PdfCheckerState {
  jobs: PdfJob[];

  /** Add a new job and begin the simulation pipeline */
  addJob: (
    fileName: string,
    fileSize: number,
    categories: PdfCheckCategory[]
  ) => string;

  /** Patch a single job by ID */
  updateJob: (id: string, patch: Partial<PdfJob>) => void;

  /** Remove a job from history */
  removeJob: (id: string) => void;

  /** Clear all completed/failed jobs */
  clearHistory: () => void;

  /** Compute aggregate stats */
  getStats: () => PdfJobStats;

  /** Get jobs filtered by status */
  getJobsByStatus: (status: PdfJobStatus) => PdfJob[];
}

/* -------------------------------------------------------------------------- */
/*                                Store                                       */
/* -------------------------------------------------------------------------- */

export const usePdfCheckerStore = create<PdfCheckerState>()(
  persist(
    (set, get) => ({
      jobs: [],

      addJob: (fileName, fileSize, categories) => {
        const id = generateId();
        const newJob: PdfJob = {
          id,
          fileName,
          fileSize,
          categories,
          status: 'uploading',
          uploadProgress: 0,
          processingProgress: 0,
          createdAt: new Date().toISOString(),
          completedAt: null,
          issuesFound: null,
          issuesFixed: null,
          remediatedFileUrl: null,
          errorMessage: null,
        };

        set((state) => ({ jobs: [newJob, ...state.jobs] }));

        // Kick off the simulated pipeline
        simulateJobPipeline(id, get().updateJob);

        return id;
      },

      updateJob: (id, patch) =>
        set((state) => ({
          jobs: state.jobs.map((job) =>
            job.id === id ? { ...job, ...patch } : job
          ),
        })),

      removeJob: (id) =>
        set((state) => ({
          jobs: state.jobs.filter((job) => job.id !== id),
        })),

      clearHistory: () =>
        set((state) => ({
          jobs: state.jobs.filter(
            (job) => job.status !== 'completed' && job.status !== 'failed'
          ),
        })),

      getStats: () => {
        const { jobs } = get();
        return {
          totalUploads: jobs.length,
          completedJobs: jobs.filter((j) => j.status === 'completed').length,
          inProgressJobs: jobs.filter(
            (j) =>
              j.status === 'uploading' ||
              j.status === 'queued' ||
              j.status === 'processing'
          ).length,
          failedJobs: jobs.filter((j) => j.status === 'failed').length,
          totalIssuesFound: jobs.reduce(
            (sum, j) => sum + (j.issuesFound ?? 0),
            0
          ),
          totalIssuesFixed: jobs.reduce(
            (sum, j) => sum + (j.issuesFixed ?? 0),
            0
          ),
        };
      },

      getJobsByStatus: (status) =>
        get().jobs.filter((j) => j.status === status),
    }),
    {
      name: 'pdf-checker-jobs',
      partialize: (state) => ({
        // Only persist jobs that are completed or failed — active ones
        // will not survive a reload in the demo simulation.
        jobs: state.jobs.filter(
          (j) => j.status === 'completed' || j.status === 'failed'
        ),
      }),
    }
  )
);
