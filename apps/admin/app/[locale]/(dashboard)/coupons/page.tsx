import type { ReactElement } from 'react';
import { getTranslations } from 'next-intl/server';
import { PageHeader } from '@/components/shared/page-header';

export default async function CouponsPage(): Promise<ReactElement> {
  const t = await getTranslations('pages');
  const common = await getTranslations('common');
  return (
    <div className="space-y-6">
      <PageHeader title={t('coupons')} description={common('pageUnderConstruction')} />
    </div>
  );
}
