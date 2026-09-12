import Link from 'next/link';
import { getTranslations, getLocale } from 'next-intl/server';

export default async function NotFound() {
  const t = await getTranslations('notFound');
  const locale = await getLocale();

  return (
    <div style={{ textAlign: 'center', padding: '4rem' }}>
      <h2>{t('title')}</h2>
      <p>{t('description')}</p>
      <Link href={`/${locale}/users`}>{t('home')}</Link>
    </div>
  );
}
