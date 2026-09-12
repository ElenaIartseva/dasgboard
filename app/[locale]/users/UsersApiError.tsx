import { getTranslations } from 'next-intl/server';
import styles from './page.module.scss';

type UsersApiErrorProps = {
  message?: string;
};

export async function UsersApiError({ message }: UsersApiErrorProps) {
  const t = await getTranslations('errors');

  return (
    <div className={styles.apiError} role="alert">
      <h2>{t('apiUnavailable')}</h2>
      <p>{message ?? t('apiUnavailableHint')}</p>
    </div>
  );
}
