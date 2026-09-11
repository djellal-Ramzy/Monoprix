import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Merge Tailwind classes without conflicts (shadcn/ui pattern).
 */
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

/**
 * Format a price in DZD (Algerian Dinar).
 */
export function formatPrice(amount, locale = 'ar-DZ') {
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
export function isRTL(locale) {
  return locale === 'ar';
}

/**
 * Returns the text direction for a given locale.
 */
export function getDir(locale) {
  return isRTL(locale) ? 'rtl' : 'ltr';
}

/**
 * Truncate text to a max character count.
 */
export function truncate(text, maxLength = 120) {
  if (!text) return '';
  return text.length > maxLength ? `${text.slice(0, maxLength)}...` : text;
}

/**
 * Calculate discount percentage between two prices.
 */
export function discountPercent(price, compareAtPrice) {
  if (!compareAtPrice || compareAtPrice <= price) return 0;
  return Math.round(((compareAtPrice - price) / compareAtPrice) * 100);
}
