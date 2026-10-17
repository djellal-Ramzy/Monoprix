import { createNavigation } from 'next-intl/navigation';
import { defineRouting } from 'next-intl/routing';

const routing = defineRouting({
  locales: ['ar', 'fr', 'en'],
  defaultLocale: 'ar',
  localePrefix: 'always',
});

const { Link, redirect, usePathname, useRouter } = createNavigation(routing);

export { routing, Link, redirect, usePathname, useRouter };
