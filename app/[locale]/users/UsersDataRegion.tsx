'use client';

import { ReactNode } from 'react';
import { useTranslations } from 'next-intl';
import { useNavigationPending } from '@/contexts/NavigationPendingContext';
import { Spinner } from '@/components/Spinner/Spinner';
import styles from './page.module.scss';

export function UsersDataRegion({ children }: { children: ReactNode }) {
  const { isPending } = useNavigationPending();
  const t = useTranslations('dashboard');

  return (
    <div className={styles.dataRegion} aria-busy={isPending}>
      <div aria-live="polite" aria-atomic="true" className={styles.srOnly}>
        {isPending ? t('loading') : ''}
      </div>
      <div className={styles.dataContent}>{children}</div>
      {isPending && (
        <div className={styles.pendingOverlay} aria-hidden="true">
          <Spinner />
        </div>
      )}
    </div>
  );
}
