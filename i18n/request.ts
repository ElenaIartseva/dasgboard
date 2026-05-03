import { getRequestConfig } from 'next-intl/server';

export default getRequestConfig(async ({ locale }) => {
  const resolvedLocale = locale || 'en';
  const locales = ['en', 'ru'];
  
  if (!locales.includes(resolvedLocale)) {
    throw new Error(`Invalid locale: ${resolvedLocale}`);
  }

  const messages = (await import(`../messages/${resolvedLocale}.json`)).default;
  
  return {
    locale: resolvedLocale,
    messages
  };
});