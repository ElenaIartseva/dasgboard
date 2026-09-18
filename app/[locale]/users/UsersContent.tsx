import { Suspense } from 'react';
import { getTranslations } from 'next-intl/server';
import { fetchUsers, searchUsers } from '@/types/api';
import { alignSkip, clampSkip, parseSkipParam } from '@/utils/searchParams';
import { computeAvgAge, computeUniqueCompaniesCount } from '@/utils/userMetrics';
import { toUsersListResponse } from '@/utils/toUserListItem';
import { UserTable } from '@/components/UserTable/UserTable';
import { Pagination } from '@/components/Pagination/Pagination';
import { UsersApiError } from './UsersApiError';
import { UsersResultsAnnouncer } from './UsersResultsAnnouncer';
import { UsersKpiGrid } from './UsersKpiGrid';

export const USERS_PAGE_LIMIT = 10;

type UsersContentProps = {
  searchParams: Promise<{ skip?: string; q?: string }>;
};

export default async function UsersContent({ searchParams }: UsersContentProps) {
  const params = await searchParams;
  let skip = alignSkip(parseSkipParam(params.skip ?? '0'), USERS_PAGE_LIMIT);
  const q = params.q ?? '';
  const t = await getTranslations('dashboard');

  const kpiTitles = {
    totalUsers: t('totalUsers'),
    avgAgePage: t('avgAgePage'),
    companiesPage: t('companiesPage'),
  };

  const loadPage = (pageSkip: number) =>
    q
      ? searchUsers(q, USERS_PAGE_LIMIT, pageSkip)
      : fetchUsers(USERS_PAGE_LIMIT, pageSkip);

  let data;
  try {
    let raw = await loadPage(skip);
    const nextSkip = clampSkip(skip, USERS_PAGE_LIMIT, raw.total);
    if (nextSkip !== skip) {
      skip = nextSkip;
      raw = await loadPage(skip);
    }
    data = toUsersListResponse(raw);
  } catch (error) {
    const message = error instanceof Error ? error.message : undefined;
    return <UsersApiError message={message} />;
  }

  const avgAge = computeAvgAge(data.users);
  const uniqueCompaniesCount = computeUniqueCompaniesCount(data.users);

  return (
    <>
      <UsersResultsAnnouncer total={data.total} query={q} />
      <UsersKpiGrid
        titles={kpiTitles}
        values={{
          total: data.total,
          avgAge: avgAge.toFixed(1),
          companies: uniqueCompaniesCount,
        }}
      />
      <UserTable users={data.users} />
      <Suspense fallback={null}>
        <Pagination
          total={data.total}
          limit={USERS_PAGE_LIMIT}
          currentSkip={skip}
        />
      </Suspense>
    </>
  );
}
