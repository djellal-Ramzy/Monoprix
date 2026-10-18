import { redirect } from 'next/navigation';

export default function RootPage(): never {
  // Always redirect root to dashboard
  // Middleware will intercept this and redirect to /login if unauthenticated
  redirect('/dashboard');
}
