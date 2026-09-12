'use client';

import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { HeaderProps } from './Header.props';
import styles from './Header.module.scss';

export const Header = ({ children }: HeaderProps) => {
  const locale = useLocale();
  const t = useTranslations('dashboard');

  return (
    <header className={styles.header}>
      <div className={styles.logo}>
        <Link href={`/${locale}/users`}>{t('title')}</Link>
      </div>
      <div className={styles.actions}>
        {children}
      </div>
    </header>
  );
};
