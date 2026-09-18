'use client';

import { Suspense, useState, useCallback } from 'react';
import { useSearchParams } from 'next/navigation';
import { Header } from '@/components/Header/Header';
import { SearchFilter } from '@/components/SearchFilter/SearchFilter';
import { ThemeSwitcher } from '@/components/ThemeSwitcher/ThemeSwitcher';
import { LanguageSwitcher } from '@/components/LanguageSwitcher/LanguageSwitcher';
import { UserModal } from '@/components/UserModal/UserModal';
import { UserModalProvider } from '@/contexts/UserModalContext';
import { NavigationPendingProvider } from '@/contexts/NavigationPendingContext';
import { useTransitionSearchParams } from '@/hooks/useSearchParamsState';
import { UserListItem } from '@/types/user';
import styles from './page.module.scss';

function SearchBar() {
  const searchParams = useSearchParams();
  const searchQuery = searchParams.get('q') ?? '';
  const updateParams = useTransitionSearchParams();

  const handleSearch = useCallback(
    (query: string) => {
      updateParams({ q: query || null, skip: '0' });
    },
    [updateParams]
  );

  return <SearchFilter onSearch={handleSearch} initialQuery={searchQuery} />;
}

function DashboardFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className={styles.dashboard}>
      <Header>
        <div className={styles.controls}>
          <Suspense fallback={<div className={styles.searchSlot} aria-hidden="true" />}>
            <SearchBar />
          </Suspense>
          <LanguageSwitcher />
          <ThemeSwitcher />
        </div>
      </Header>
      {children}
    </div>
  );
}

function UserModalShell({ children }: { children: React.ReactNode }) {
  const [selectedUser, setSelectedUser] = useState<UserListItem | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openUser = useCallback((user: UserListItem) => {
    setSelectedUser(user);
    setIsModalOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setIsModalOpen(false);
    setSelectedUser(null);
  }, []);

  return (
    <UserModalProvider openUser={openUser}>
      <DashboardFrame>{children}</DashboardFrame>
      <UserModal user={selectedUser} isOpen={isModalOpen} onClose={closeModal} />
    </UserModalProvider>
  );
}

export default function UsersDashboardShell({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <NavigationPendingProvider>
      <UserModalShell>{children}</UserModalShell>
    </NavigationPendingProvider>
  );
}
