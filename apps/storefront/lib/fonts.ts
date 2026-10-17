import { Inter } from 'next/font/google';
import { Noto_Sans_Arabic } from 'next/font/google';

export const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
}) satisfies ReturnType<typeof Inter>;

export const notoSansArabic = Noto_Sans_Arabic({
  subsets: ['arabic'],
  variable: '--font-noto-arabic',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
}) satisfies ReturnType<typeof Noto_Sans_Arabic>;
