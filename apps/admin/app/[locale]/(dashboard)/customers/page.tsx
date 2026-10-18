import type { ReactElement } from 'react';
import { getTranslations } from 'next-intl/server';
import { PageHeader } from '@/components/shared/page-header';

export default async function CustomersPage(): Promise<ReactElement> {
  const t = await getTranslations('pages');
  const common = await getTranslations('common');
  return (
    <div className="space-y-6">
      <PageHeader title={t('customers')} description={common('pageUnderConstruction')} />
    </div>
  );
}
