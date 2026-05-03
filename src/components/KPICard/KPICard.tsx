import { memo } from 'react';
import { KPICardProps } from './KPICard.props';
import styles from './KPICard.module.scss';

export const KPICard = memo(({ title, value, icon, loading = false }: KPICardProps) => {
  return (
    <div className={styles.card}>
      <div className={styles.icon}>{icon}</div>
      <div className={styles.content}>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.value}>{loading ? '—' : value}</p>
      </div>
    </div>
  );
});

KPICard.displayName = 'KPICard';