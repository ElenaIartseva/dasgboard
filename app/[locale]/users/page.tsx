import { Suspense } from 'react';
import { setRequestLocale } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import UsersDashboardShell from './UsersDashboardShell';
import UsersContent from './UsersContent';
import { UsersContentSkeleton } from './UsersContentSkeleton';
import { UsersDataRegion } from './UsersDataRegion';

type UsersPageProps = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ skip?: string; q?: string }>;
};

export default async function UsersPage({ params, searchParams }: UsersPageProps) {
  const { locale } = await params;

  if (routing.locales.includes(locale as (typeof routing.locales)[number])) {
    setRequestLocale(locale);
  }

  return (
    <UsersDashboardShell>
      <UsersDataRegion>
        <Suspense fallback={<UsersContentSkeleton />}>
          <UsersContent searchParams={searchParams} />
        </Suspense>
      </UsersDataRegion>
    </UsersDashboardShell>
  );
}
