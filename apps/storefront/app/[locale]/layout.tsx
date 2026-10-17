import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { inter, notoSansArabic } from '../../lib/fonts';
import { getDir } from '../../lib/utils';
import { Providers } from '../../store/provider';
import { Toaster } from '../../components/ui/sonner';
import { routing } from '../../i18n/routing';
import '../../app/globals.css';
import type { Metadata } from 'next';
import type { ReactElement, ReactNode } from 'react';

type LocaleParams = { params: Promise<{ locale: string }> };
type Messages = {
  meta?: unknown;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function isSupportedLocale(
  locale: string,
): locale is (typeof routing.locales)[number] {
  return routing.locales.some((supportedLocale) => supportedLocale === locale);
}

export function generateStaticParams(): { locale: string }[] {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: LocaleParams): Promise<Metadata> {
  const { locale } = await params;
  const messages: Messages = await getMessages({ locale });
  const rawMeta = messages.meta;
  const meta = isRecord(rawMeta) ? rawMeta : {};
  const siteTitle =
    typeof meta.siteTitle === 'string' ? meta.siteTitle : undefined;
  const siteDescription =
    typeof meta.siteDescription === 'string' ? meta.siteDescription : '';

  return {
    title: {
      default: siteTitle || 'Monoprix Algeria',
      template: `%s | ${siteTitle || 'Monoprix'}`,
    },
    description: siteDescription,
    metadataBase: new URL(
      process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
    ),
    openGraph: {
      type: 'website',
      locale: locale === 'ar' ? 'ar_DZ' : locale === 'fr' ? 'fr_DZ' : 'en_US',
      siteName: siteTitle,
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: LocaleParams & { children: ReactNode }): Promise<ReactElement> {
  const { locale } = await params;

  if (!isSupportedLocale(locale)) {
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
