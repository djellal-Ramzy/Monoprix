'use client';

import { useActionState } from 'react';
import { useTranslations } from 'next-intl';
import { loginAction } from '../actions';
import { cn } from '@/lib/utils';

const initialState = { error: null };

/**
 * Login form — Client Component.
 *
 * Uses React 19 useActionState to wire the form to the loginAction server action.
 * Client-side validation is handled by native HTML attributes (required, type="email").
 * The server action performs deeper validation and sets the access_token cookie.
 *
 * react-hook-form + zod validation can be layered on top in Phase 3 if needed.
 */
export function LoginForm(): React.ReactElement {
  const t = useTranslations('auth');
  const [state, formAction, isPending] = useActionState(loginAction, initialState);

  return (
    <form action={formAction} className="space-y-4" noValidate>
      {/* Email */}
      <div className="space-y-1.5">
        <label
          htmlFor="login-email"
          className="block text-sm font-medium text-foreground"
        >
          {t('email')}
        </label>
        <input
          id="login-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          placeholder={t('emailPlaceholder')}
          className={cn(
            'w-full rounded-md border bg-background px-3 py-2 text-sm',
            'text-foreground placeholder:text-muted-foreground',
            'focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent',
            'disabled:opacity-50 transition-colors',
          )}
          disabled={isPending}
        />
      </div>

      {/* Password */}
      <div className="space-y-1.5">
        <label
          htmlFor="login-password"
          className="block text-sm font-medium text-foreground"
        >
          {t('password')}
        </label>
        <input
          id="login-password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          placeholder={t('passwordPlaceholder')}
          className={cn(
            'w-full rounded-md border bg-background px-3 py-2 text-sm',
            'text-foreground placeholder:text-muted-foreground',
            'focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent',
            'disabled:opacity-50 transition-colors',
          )}
          disabled={isPending}
        />
      </div>

      {/* Server-side error */}
      {state.error && (
        <p
          role="alert"
          className="text-sm text-destructive font-medium"
        >
          {state.error}
        </p>
      )}

      {/* Submit */}
      <button
        id="login-submit-btn"
        type="submit"
        disabled={isPending}
        className={cn(
          'w-full rounded-md bg-primary px-4 py-2.5 text-sm font-semibold',
          'text-primary-foreground hover:bg-primary/90 transition-colors',
          'focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
          'disabled:opacity-60 disabled:cursor-not-allowed',
        )}
      >
        {isPending ? t('loggingIn') : t('loginButton')}
      </button>
    </form>
  );
}
