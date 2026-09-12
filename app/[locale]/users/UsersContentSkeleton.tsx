import { getTranslations } from 'next-intl/server';
import { UserTableSkeleton } from '@/components/UserTable/UserTableSkeleton';
import { UsersKpiGrid } from './UsersKpiGrid';

export async function UsersContentSkeleton() {
  const t = await getTranslations('dashboard');

  return (
    <>
      <UsersKpiGrid
        titles={{
          totalUsers: t('totalUsers'),
          avgAgePage: t('avgAgePage'),
          companiesPage: t('companiesPage'),
        }}
        values={{ total: '—', avgAge: '—', companies: '—' }}
        loading
      />
      <UserTableSkeleton />
    </>
  );
}
