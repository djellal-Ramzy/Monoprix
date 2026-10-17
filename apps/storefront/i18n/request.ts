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

function isLocale(value: string | undefined): value is keyof typeof messages {
  return value !== undefined && Object.hasOwn(messages, value);
}

export default getRequestConfig(async ({ requestLocale }) => {
  const requestedLocale = await requestLocale;
  const locale = isLocale(requestedLocale)
    ? requestedLocale
    : routing.defaultLocale;

  return {
    locale,
    messages: messages[locale],
  };
});
