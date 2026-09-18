'use client';
import { useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { Header } from '@/components/Header/Header';
import { LanguageSwitcher } from '@/components/LanguageSwitcher/LanguageSwitcher';
import { ThemeSwitcher } from '@/components/ThemeSwitcher/ThemeSwitcher';
import { useToast } from '@/hooks/useToast';
import styles from './page.module.scss';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const { showToast } = useToast();
  const t = useTranslations('errors');

  useEffect(() => {
    showToast(error.message || t('loadFailed'), 'error');
  }, [error, showToast, t]);

  return (
    <div className={styles.dashboard}>
      <Header>
        <div className={styles.controls}>
          <LanguageSwitcher />
          <ThemeSwitcher />
        </div>
      </Header>
      <div className={styles.errorState}>
        <h2>{t('title')}</h2>
        <button type="button" onClick={reset} className={styles.retryBtn}>
          {t('tryAgain')}
        </button>
      </div>
    </div>
  );
}
