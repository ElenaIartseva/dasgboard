'use client';
import { useState } from 'react';
import { useUsers } from '@/hooks/useUsers';
import { UserTable } from '@/src/components/UserTable/UserTable';
import { KPICard } from '@/src/components/KPICard/KPICard';
import { Pagination } from '@/src/components/Pagination/Pagination';
import { SearchFilter } from '@/src/components/SearchFilter/SearchFilter';
import { ThemeSwitcher } from '@/src/components/ThemeSwitcher/ThemeSwitcher';
import { LanguageSwitcher } from '@/src/components/LanguageSwitcher/LanguageSwitcher';
import { Header } from '@/src/components/Header/Header';
import { UserModal } from '@/src/components/UserModal/UserModal';
import { User } from '@/types/user';
import { useTranslations } from 'next-intl';
import styles from './page.module.scss';
import IconAge from '@/public/icons/age.svg';
import IconCompany from '@/public/icons/company.svg';
import IconAmount from '@/public/icons/amount.svg';

export default function UsersDashboard() {
  const t = useTranslations('dashboard');
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const {
    users,
    total,
    skip,
    limit,
    loading,
    avgAge,
    uniqueCompaniesCount,
    handlePageChange,
    setSearchQuery,
  } = useUsers(10);

  const handleUserClick = (user: User) => {
    setSelectedUser(user);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedUser(null);
  };

  if (loading) {
    return (
      <div className={styles.dashboard}>
        <Header />
        <div className={styles.kpiGrid}>
          <KPICard title={t('totalUsers')} value="—" icon={<IconAmount className={styles.icon}/>} loading />
          <KPICard title={t('avgAge')} value="—" icon={<IconAge className={styles.icon}/>} loading />
          <KPICard title={t('companies')} value="—" icon={<IconCompany className={styles.icon}/>} loading />
        </div>
        <UserTable loading />
      </div>
    );
  }

  return (
    <div className={styles.dashboard}>
      <Header>
        <div className={styles.controls}>
          <SearchFilter onSearch={setSearchQuery} />
           <LanguageSwitcher /> 
          <ThemeSwitcher />
        </div>
      </Header>
      <div className={styles.kpiGrid}>
          <KPICard title={t('totalUsers')} value={total} icon={<IconAmount className={styles.icon}/>} />
          <KPICard title={t('avgAge')} value={avgAge.toFixed(1)} icon={<IconAge className={styles.icon}/>} />
          <KPICard title={t('companies')} value={uniqueCompaniesCount} icon={<IconCompany className={styles.icon}/>} />
      </div>
      <UserTable users={users} onUserClick={handleUserClick} />
      <Pagination
        total={total}
        limit={limit}
        currentSkip={skip}
        onPageChange={handlePageChange}
      />
      <UserModal user={selectedUser} isOpen={isModalOpen} onClose={closeModal} />
    </div>
  );
}