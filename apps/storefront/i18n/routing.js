const { createNavigation } = require('next-intl/navigation');
const { defineRouting } = require('next-intl/routing');

const routing = defineRouting({
  locales: ['ar', 'fr', 'en'],
  defaultLocale: 'ar',
  localePrefix: 'always',
});

const { Link, redirect, usePathname, useRouter } = createNavigation(routing);

module.exports = { routing, Link, redirect, usePathname, useRouter };
