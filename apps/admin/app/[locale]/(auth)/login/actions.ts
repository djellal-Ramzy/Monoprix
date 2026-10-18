'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

interface LoginActionState {
  error: string | null;
}

/**
 * Server action for the login form.
 *
 * PLACEHOLDER IMPLEMENTATION — the backend auth endpoint does not exist yet.
 * When the NestJS API is ready, replace the placeholder block with a real
 * call to POST /api/v1/auth/admin/login and derive the access token from
 * the response body or Set-Cookie header.
 *
 * The action sets an `access_token` cookie so the middleware auth guard
 * recognises the session. In production this cookie should be:
 *   - httpOnly: true  (JS cannot read it)
 *   - secure: true    (HTTPS only)
 *   - sameSite: 'lax' (CSRF protection)
 */
export async function loginAction(
  _prevState: LoginActionState,
  formData: FormData,
): Promise<LoginActionState> {
  const email = formData.get('email')?.toString().trim() ?? '';
  const password = formData.get('password')?.toString() ?? '';

  if (!email || !password) {
    return { error: 'Email and password are required.' };
  }

  // ── PLACEHOLDER ────────────────────────────────────────────────────────────
  // TODO: Replace this block with a real API call once the backend is ready.
  //
  // const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000/api/v1';
  // const res = await fetch(`${apiUrl}/auth/admin/login`, {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify({ email, password }),
  //   cache: 'no-store',
  // });
  //
  // if (!res.ok) {
  //   const body = await res.json().catch(() => ({}));
  //   return { error: body?.message ?? 'Invalid credentials.' };
  // }
  //
  // const { data } = await res.json(); // ApiSuccessResponse<AuthTokens>
  // const token = data.accessToken;
  // ──────────────────────────────────────────────────────────────────────────

  // PLACEHOLDER TOKEN — accepted by the middleware auth guard during development.
  const token = 'dev-placeholder-token';

  const cookieStore = await cookies();
  cookieStore.set('access_token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 7, // 7 days
  });

  redirect('/dashboard');
}
