'use client';

import { useTranslations } from 'next-intl';
import styles from './page.module.scss';

type UsersResultsAnnouncerProps = {
  total: number;
  query: string;
};

export function UsersResultsAnnouncer({ total, query }: UsersResultsAnnouncerProps) {
  const t = useTranslations('dashboard');

  return (
    <div aria-live="polite" aria-atomic="true" className={styles.srOnly}>
      {query
        ? t('resultsLoadedSearch', { total, query })
        : t('resultsLoaded', { total })}
    </div>
  );
}
