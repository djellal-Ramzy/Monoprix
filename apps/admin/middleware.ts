import createMiddleware from 'next-intl/middleware';
import { type NextRequest, NextResponse } from 'next/server';
import { routing } from './i18n/routing';

const intlMiddleware = createMiddleware(routing);

/**
 * Routes that are publicly accessible without an authenticated session.
 * All other routes are protected and require a valid `access_token` cookie.
 */
const PUBLIC_PATHS = ['/login'];

/**
 * Checks whether the current pathname is a public (unauthenticated) route.
 */
function isPublicPath(pathname: string): boolean {
  return PUBLIC_PATHS.some(
    (path) => pathname === path || pathname.startsWith(`${path}/`),
  );
}

/**
 * Combined middleware: locale detection (next-intl) + frontend auth guard.
 *
 * Auth guard logic (frontend only — NOT a substitute for backend authorization):
 * - If the user has no `access_token` cookie and tries to access a protected
 *   route, they are redirected to /login.
 * - If the user has an `access_token` cookie and visits /login, they are
 *   redirected to /dashboard.
 *
 * TODO: When the NestJS auth backend is ready, replace this cookie check with
 * a lightweight token-validation call (e.g., verify the JWT signature server-side
 * using the `jose` library) so that expired or tampered tokens are caught here.
 */
export default function middleware(request: NextRequest): NextResponse {
  const { pathname } = request.nextUrl;

  const accessToken = request.cookies.get('access_token')?.value;
  const isAuthenticated = Boolean(accessToken);

  // Redirect authenticated users away from /login to /dashboard
  if (isAuthenticated && pathname === '/login') {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  // Redirect unauthenticated users away from protected routes to /login
  if (!isAuthenticated && !isPublicPath(pathname)) {
    const loginUrl = new URL('/login', request.url);
    return NextResponse.redirect(loginUrl);
  }

  // Delegate locale detection and cookie setting to next-intl
  return intlMiddleware(request) as NextResponse;
}

export const config = {
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)', '/'],
};