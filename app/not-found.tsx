import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import { routing } from '@/i18n/routing';

export default async function NotFound() {
  const t = await getTranslations('notFound');

  return (
    <div style={{ textAlign: 'center', padding: '4rem' }}>
      <h2>{t('title')}</h2>
      <p>{t('description')}</p>
      <Link href={`/${routing.defaultLocale}/users`}>{t('home')}</Link>
    </div>
  );
}
