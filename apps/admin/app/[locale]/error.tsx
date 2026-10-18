'use client';

import type { ReactElement } from 'react';

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

/**
 * Global error boundary for the admin app.
 * Catches unhandled errors thrown during rendering in the React tree.
 * Must be a Client Component (Next.js requirement for error.tsx).
 */
export default function ErrorPage({ error, reset }: ErrorPageProps): ReactElement {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="max-w-md space-y-6 text-center px-4">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold text-foreground">500</h1>
          <h2 className="text-xl font-semibold text-foreground">
            Something went wrong
          </h2>
          <p className="text-sm text-muted-foreground">
            {error.message ?? 'An unexpected error occurred. Please try again.'}
          </p>
          {error.digest && (
            <p className="text-xs text-muted-foreground font-mono">
              Error ID: {error.digest}
            </p>
          )}
        </div>
        <button
          id="error-reset-btn"
          onClick={reset}
          className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
        >
          Try again
        </button>
      </div>
    </div>
  );
}
