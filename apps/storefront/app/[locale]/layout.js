import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { inter, notoSansArabic } from '../../lib/fonts';
import { getDir } from '../../lib/utils';
import { Providers } from '../../store/provider';
import { Toaster } from '../../components/ui/sonner';
import { routing } from '../../i18n/routing';
import '../../app/globals.css';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const messages = await getMessages({ locale });
  const meta = messages?.meta || {};

  return {
    title: {
      default: meta.siteTitle || 'Monoprix Algeria',
      template: `%s | ${meta.siteTitle || 'Monoprix'}`,
    },
    description: meta.siteDescription || '',
    metadataBase: new URL(
      process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
    ),
    openGraph: {
      type: 'website',
      locale: locale === 'ar' ? 'ar_DZ' : locale === 'fr' ? 'fr_DZ' : 'en_US',
      siteName: meta.siteTitle,
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function LocaleLayout({ children, params }) {
  const { locale } = await params;

  if (!routing.locales.includes(locale)) {
    notFound();
  }

  const messages = await getMessages({ locale });
  const dir = getDir(locale);

  return (
    <html
      lang={locale}
      dir={dir}
      className={`${inter.variable} ${notoSansArabic.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-background antialiased">
        <NextIntlClientProvider messages={messages} locale={locale}>
          <Providers>
            {children}
            <Toaster position={dir === 'rtl' ? 'bottom-right' : 'bottom-left'} />
          </Providers>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
