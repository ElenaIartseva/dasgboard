'use client';

import { KPICard } from '@/components/KPICard/KPICard';
import IconAge from '@/public/icons/age.svg';
import IconCompany from '@/public/icons/company.svg';
import IconAmount from '@/public/icons/amount.svg';
import styles from './page.module.scss';

export type UsersKpiGridProps = {
  titles: {
    totalUsers: string;
    avgAgePage: string;
    companiesPage: string;
  };
  values: {
    total: string | number;
    avgAge: string | number;
    companies: string | number;
  };
  loading?: boolean;
};

export function UsersKpiGrid({ titles, values, loading = false }: UsersKpiGridProps) {
  return (
    <div className={styles.kpiGrid}>
      <KPICard
        title={titles.totalUsers}
        value={values.total}
        icon={<IconAmount className={styles.icon} />}
        loading={loading}
      />
      <KPICard
        title={titles.avgAgePage}
        value={values.avgAge}
        icon={<IconAge className={styles.icon} />}
        loading={loading}
      />
      <KPICard
        title={titles.companiesPage}
        value={values.companies}
        icon={<IconCompany className={styles.icon} />}
        loading={loading}
      />
    </div>
  );
}
