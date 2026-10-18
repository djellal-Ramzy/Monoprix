import type { ReactElement } from 'react';
import { getTranslations } from 'next-intl/server';
import { PageHeader } from '@/components/shared/page-header';

export default async function CategoriesPage(): Promise<ReactElement> {
  const t = await getTranslations('pages');
  const common = await getTranslations('common');
  return (
    <div className="space-y-6">
      <PageHeader title={t('categories')} description={common('pageUnderConstruction')} />
    </div>
  );
}
