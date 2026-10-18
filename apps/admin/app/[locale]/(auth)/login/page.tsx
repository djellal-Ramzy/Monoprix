import type { ReactElement } from 'react';
import { getTranslations } from 'next-intl/server';
import { LoginForm } from './_components/login-form';

/**
 * Login page — Server Component wrapper.
 *
 * Fetches translations server-side and passes the translated strings
 * as static text alongside the <LoginForm> client component.
 * This keeps the heading/subtext in the server render while the form
 * (which needs useActionState + useTranslations) is a client island.
 */
export default async function LoginPage(): Promise<ReactElement> {
  const t = await getTranslations('auth');

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="space-y-2 text-center">
        <div className="flex items-center justify-center gap-2 mb-6">
          <div className="h-9 w-9 rounded-lg bg-primary flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-base">M</span>
          </div>
          <span className="text-xl font-bold text-foreground">Monoprix</span>
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          {t('loginTitle')}
        </h1>
        <p className="text-sm text-muted-foreground">{t('loginSubtitle')}</p>
      </div>

      {/* Login form card */}
      <div className="rounded-xl border bg-card p-6 shadow-sm">
        <LoginForm />
      </div>
    </div>
  );
}
