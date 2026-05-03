import { memo } from 'react';
import { useTranslations } from 'next-intl';
import { UserTableHeader } from './UserTableHeader';
import { UserTableRow } from './UserTableRow';
import { UserTableSkeleton } from './UserTableSkeleton';
import { UserTableProps } from './UserTable.props';
import styles from './UserTable.module.scss';

const COLUMNS = ['firstName', 'lastName', 'email', 'phone', 'company', 'address', 'age'];

export const UserTable = memo(({ users = [], onUserClick = () => {}, loading = false }: UserTableProps) => {
  const t = useTranslations('users');
  
  if (loading) {
    return <UserTableSkeleton />;
  }

  return (
    <div className={styles.tableWrapper}>
      <table className={styles.table}>
        <UserTableHeader columns={COLUMNS} />
        <tbody>
          {users.map((user) => (
            <UserTableRow key={user.id} user={user} onClick={onUserClick} columns={COLUMNS} />
          ))}
        </tbody>
      </table>
      {users.length === 0 && (
        <div className={styles.empty}>{t('empty')}</div>
      )}
    </div>
  );
});

UserTable.displayName = 'UserTable';