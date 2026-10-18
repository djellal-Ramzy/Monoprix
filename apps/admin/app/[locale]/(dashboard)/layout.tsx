import type { ReactElement, ReactNode } from 'react';
import { getTranslations } from 'next-intl/server';
import { Sidebar } from '@/components/layout/sidebar';

/**
 * Dashboard shell layout — Server Component.
 *
 * Renders the sidebar + top header frame around all protected routes.
 * The <Sidebar> is a 'use client' island (uses usePathname + useTranslations).
 * This layout itself stays a Server Component; getTranslations() is the
 * server-compatible alternative to the useTranslations() hook.
 *
 * Locale + Redux providers are hoisted into the root layout (app/layout.tsx).
 */
export default async function DashboardLayout({
  children,
}: {
  children: ReactNode;
}): Promise<ReactElement> {
  const shell = await getTranslations('shell');

  return (
    <div className="flex min-h-screen">
      <Sidebar />

      <main className="flex-1 flex flex-col min-w-0">
        {/* Top header */}
        <header className="flex h-14 items-center gap-4 border-b bg-background px-6 flex-shrink-0">
          <div className="flex-1" />
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-foreground hidden sm:block">
              {shell('admin')}
            </span>
            <div
              className="h-8 w-8 rounded-full bg-primary flex items-center justify-center"
              aria-label="Admin avatar"
            >
              <span className="text-primary-foreground font-semibold text-xs">
                A
              </span>
            </div>
          </div>
        </header>

        {/* Page content */}
        <div className="flex-1 p-6 bg-muted/20 overflow-auto">{children}</div>
      </main>
    </div>
  );
}
