/**
 * Auth feature types.
 * These are admin-only types — do not import from here in the NestJS API.
 * The backend auth contract shapes live in @monoprix/shared when they are published.
 */

export interface LoginFormValues {
  email: string;
  password: string;
}

export interface AuthTokens {
  accessToken: string;
  /** Stored in an httpOnly cookie, not in JS memory. */
  refreshToken: string;
}

export interface AdminUser {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: 'ADMIN' | 'MANAGER' | 'STAFF';
}

/** Slice shape for local auth state (if an authSlice is added later). */
export interface AuthState {
  user: AdminUser | null;
  isAuthenticated: boolean;
}
