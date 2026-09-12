'use client';

import { Suspense, useState, useCallback } from 'react';
import { Header } from '@/components/Header/Header';
import { SearchFilter } from '@/components/SearchFilter/SearchFilter';
import { ThemeSwitcher } from '@/components/ThemeSwitcher/ThemeSwitcher';
import { LanguageSwitcher } from '@/components/LanguageSwitcher/LanguageSwitcher';
import { UserModal } from '@/components/UserModal/UserModal';
import { UserModalProvider } from '@/contexts/UserModalContext';
import { NavigationPendingProvider } from '@/contexts/NavigationPendingContext';
import {
  useSearchParamsState,
  useTransitionSearchParams,
} from '@/hooks/useSearchParamsState';
import { UserListItem } from '@/types/user';
import styles from './page.module.scss';

function DashboardShellContent({ children }: { children: React.ReactNode }) {
  const [selectedUser, setSelectedUser] = useState<UserListItem | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery] = useSearchParamsState('q', '');
  const updateParams = useTransitionSearchParams();

  const openUser = useCallback((user: UserListItem) => {
    setSelectedUser(user);
    setIsModalOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setIsModalOpen(false);
    setSelectedUser(null);
  }, []);

  const handleSearch = useCallback(
    (query: string) => {
      updateParams({ q: query || null, skip: '0' });
    },
    [updateParams]
  );

  return (
    <UserModalProvider openUser={openUser}>
      <div className={styles.dashboard}>
        <Header>
          <div className={styles.controls}>
            <SearchFilter onSearch={handleSearch} initialQuery={searchQuery} />
            <LanguageSwitcher />
            <ThemeSwitcher />
          </div>
        </Header>
        {children}
        <UserModal user={selectedUser} isOpen={isModalOpen} onClose={closeModal} />
      </div>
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
      <Suspense
        fallback={
          <div className={styles.dashboard}>
            <Header />
            {children}
          </div>
        }
      >
        <DashboardShellContent>{children}</DashboardShellContent>
      </Suspense>
    </NavigationPendingProvider>
  );
}
