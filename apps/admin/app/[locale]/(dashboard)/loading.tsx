import type { ReactElement } from 'react';

/**
 * Suspense loading skeleton for the dashboard route group.
 * Shown while dashboard route segments are being streamed.
 */
export default function DashboardLoading(): ReactElement {
  return (
    <div className="space-y-6 animate-pulse" aria-label="Loading dashboard content">
      {/* Page title skeleton */}
      <div className="h-8 w-48 rounded-md bg-muted" />

      {/* Stats cards skeleton */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="rounded-xl border bg-card p-6 space-y-4">
            <div className="h-4 w-24 rounded bg-muted" />
            <div className="h-7 w-32 rounded bg-muted" />
            <div className="h-3 w-36 rounded bg-muted" />
          </div>
        ))}
      </div>

      {/* Content area skeleton */}
      <div className="rounded-xl border bg-card p-6 space-y-4">
        <div className="h-5 w-40 rounded bg-muted" />
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="h-10 w-full rounded bg-muted" />
          ))}
        </div>
      </div>
    </div>
  );
}
