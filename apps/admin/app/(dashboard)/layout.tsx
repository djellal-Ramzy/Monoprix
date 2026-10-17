import Link from 'next/link';
import type { ReactElement, ReactNode } from 'react';

export default function DashboardLayout({
  children,
}: {
  children: ReactNode;
}): ReactElement {
  return (
    <div className="flex min-h-screen">
      <aside className="w-64 flex-col border-r bg-sidebar hidden md:flex">
        <div className="flex h-14 items-center border-b px-4">
          <span className="text-lg font-bold">Monoprix Admin</span>
        </div>
        <nav className="flex-1 overflow-y-auto p-4">
          <ul className="space-y-1">
            <li>
              <Link href="/dashboard" className="flex items-center rounded-md bg-sidebar-accent px-3 py-2 text-sm font-medium text-sidebar-accent-foreground">
                Dashboard
              </Link>
            </li>
            <li>
              <Link href="/products" className="flex items-center rounded-md px-3 py-2 text-sm font-medium text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground">
                Products
              </Link>
            </li>
            <li>
              <Link href="/orders" className="flex items-center rounded-md px-3 py-2 text-sm font-medium text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground">
                Orders
              </Link>
            </li>
          </ul>
        </nav>
      </aside>
      <main className="flex-1 flex flex-col">
        <header className="flex h-14 items-center gap-4 border-b bg-background px-6">
          <div className="flex-1"></div>
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium">Admin User</span>
            <div className="h-8 w-8 rounded-full bg-muted"></div>
          </div>
        </header>
        <div className="flex-1 p-6 bg-muted/20">
          {children}
        </div>
      </main>
    </div>
  );
}
