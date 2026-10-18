'use client';

import { useTranslations } from 'next-intl';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import {
  LayoutDashboard,
  Package,
  Tag,
  Award,
  Warehouse,
  ShoppingCart,
  Users,
  Ticket,
  Truck,
  BarChart3,
  UserCog,
  Settings,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface NavItemConfig {
  href: string;
  labelKey: string;
  icon: LucideIcon;
}

const NAV_ITEMS: NavItemConfig[] = [
  { href: '/dashboard', labelKey: 'dashboard', icon: LayoutDashboard },
  { href: '/products', labelKey: 'products', icon: Package },
  { href: '/categories', labelKey: 'categories', icon: Tag },
  { href: '/brands', labelKey: 'brands', icon: Award },
  { href: '/inventory', labelKey: 'inventory', icon: Warehouse },
  { href: '/orders', labelKey: 'orders', icon: ShoppingCart },
  { href: '/customers', labelKey: 'customers', icon: Users },
  { href: '/coupons', labelKey: 'coupons', icon: Ticket },
  { href: '/delivery', labelKey: 'delivery', icon: Truck },
  { href: '/analytics', labelKey: 'analytics', icon: BarChart3 },
  { href: '/staff', labelKey: 'staff', icon: UserCog },
  { href: '/settings', labelKey: 'settings', icon: Settings },
];

/**
 * Sidebar navigation component.
 *
 * Rendered as a 'use client' component so it can use:
 * - useTranslations() for i18n (requires NextIntlClientProvider in parent tree)
 * - usePathname() for active route highlighting
 *
 * This does NOT force the dashboard layout to be a Client Component.
 * The layout remains a Server Component and simply renders <Sidebar /> as a
 * client island within it.
 */
export function Sidebar(): React.ReactElement {
  const t = useTranslations('navigation');
  const shell = useTranslations('shell');
  const pathname = usePathname();

  return (
    <aside className="w-64 flex-col border-r bg-sidebar hidden md:flex flex-shrink-0">
      {/* Brand / logo header */}
      <div className="flex h-14 items-center border-b px-4 gap-2">
        <div className="h-7 w-7 rounded-md bg-primary flex items-center justify-center flex-shrink-0">
          <span className="text-primary-foreground font-bold text-xs">M</span>
        </div>
        <span className="text-sm font-bold text-sidebar-foreground truncate">
          {shell('title')}
        </span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto p-3">
        <ul className="space-y-0.5">
          {NAV_ITEMS.map(({ href, labelKey, icon: Icon }) => {
            const isActive =
              href === '/dashboard'
                ? pathname === '/dashboard' || pathname === '/'
                : pathname === href || pathname.startsWith(`${href}/`);

            return (
              <li key={href}>
                <Link
                  href={href}
                  className={cn(
                    'flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-sidebar-accent text-sidebar-accent-foreground'
                      : 'text-sidebar-foreground hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground',
                  )}
                >
                  <Icon
                    className={cn(
                      'h-4 w-4 flex-shrink-0',
                      isActive ? 'opacity-100' : 'opacity-60',
                    )}
                    aria-hidden="true"
                  />
                  <span>{t(labelKey as Parameters<typeof t>[0])}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
