import { getRequestConfig } from 'next-intl/server';
import { routing } from './routing';
import arMessages from '../messages/ar.json';
import enMessages from '../messages/en.json';
import frMessages from '../messages/fr.json';

const messages = {
  ar: arMessages,
  en: enMessages,
  fr: frMessages,
};

export default getRequestConfig(async ({ requestLocale }) => {
  const requestedLocale = await requestLocale;
  const locale = routing.locales.find((supported) => supported === requestedLocale)
    ?? routing.defaultLocale;

  return { locale, messages: messages[locale] };
});