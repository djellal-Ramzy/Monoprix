import type { ReactElement } from 'react';
import { getTranslations } from 'next-intl/server';
import { PageHeader } from '@/components/shared/page-header';

/**
 * Dashboard overview page — Server Component.
 *
 * Fixes the original useTranslations() runtime error by using the
 * server-compatible getTranslations() from next-intl/server.
 *
 * Stats cards currently display placeholder data.
 * TODO: Replace with RTK Query hooks once the analytics endpoint
 *       (GET /api/v1/admin/analytics/summary) is available on the NestJS API.
 *       See features/analytics/api/analyticsApi.ts for the prepared query.
 */
export default async function DashboardPage(): Promise<ReactElement> {
  const t = await getTranslations('dashboard');

  return (
    <div className="space-y-6">
      <PageHeader title={t('title')} />

      <div className="mb-4 rounded-lg border border-dashed bg-muted/30 p-4 text-sm text-muted-foreground">Les indicateurs se synchronisent avec les données de vente dès que l&apos;API analytics est disponible.</div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label={t('totalRevenue')}
          value="DZD 45,231"
          change={t('revenueChange')}
        />
        <StatCard
          label={t('pendingOrders')}
          value="2,350"
          change={t('ordersChange')}
        />
        {/* Additional stat cards will be populated from the analytics API in Phase 3 */}
      </div>
    </div>
  );
}

interface StatCardProps {
  label: string;
  value: string;
  change: string;
}

function StatCard({ label, value, change }: StatCardProps): ReactElement {
  return (
    <div className="rounded-xl border bg-card text-card-foreground shadow">
      <div className="flex flex-row items-center justify-between space-y-0 p-6 pb-2">
        <h3 className="text-sm font-medium tracking-tight text-muted-foreground">
          {label}
        </h3>
      </div>
      <div className="p-6 pt-0">
        {/* TODO: connect RTK Query — placeholder values */}
        <div className="text-2xl font-bold">{value}</div>
        <p className="text-xs text-muted-foreground mt-1">{change}</p>
      </div>
    </div>
  );
}
