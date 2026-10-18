import type { ReactElement, ReactNode } from 'react';

/**
 * Auth layout — wraps login and any future auth pages (forgot password, etc.)
 * with a centered, full-screen container.
 * Deliberately separate from the dashboard layout so auth pages render
 * without the sidebar shell.
 */
export default function AuthLayout({
  children,
}: {
  children: ReactNode;
}): ReactElement {
  return (
    <div className="flex min-h-screen items-center justify-center bg-muted/20 px-4">
      <div className="w-full max-w-sm">{children}</div>
    </div>
  );
}
