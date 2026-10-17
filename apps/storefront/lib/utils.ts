import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import type { ClassValue } from 'clsx';

/**
 * Merge Tailwind classes without conflicts (shadcn/ui pattern).
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

/**
 * Format a price in DZD (Algerian Dinar).
 */
export function formatPrice(amount: number | string, locale = 'ar-DZ'): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: 'DZD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(Number(amount));
}

/**
 * Returns true if the locale uses RTL text direction.
 */
export function isRTL(locale: string): boolean {
  return locale === 'ar';
}

/**
 * Returns the text direction for a given locale.
 */
export function getDir(locale: string): 'rtl' | 'ltr' {
  return isRTL(locale) ? 'rtl' : 'ltr';
}

/**
 * Truncate text to a max character count.
 */
export function truncate(
  text: string | null | undefined,
  maxLength = 120,
): string {
  if (!text) return '';
  return text.length > maxLength ? `${text.slice(0, maxLength)}...` : text;
}

/**
 * Calculate discount percentage between two prices.
 */
export function discountPercent(
  price: number,
  compareAtPrice?: number | null,
): number {
  if (!compareAtPrice || compareAtPrice <= price) return 0;
  return Math.round(((compareAtPrice - price) / compareAtPrice) * 100);
}
