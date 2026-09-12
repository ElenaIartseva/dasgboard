import { memo, KeyboardEvent } from 'react';
import { useTranslations } from 'next-intl';
import { UserTableRowProps } from './UserTable.props';
import styles from './UserTable.module.scss';

export const UserTableRow = memo(({ user, onClick, columns }: UserTableRowProps) => {
  const t = useTranslations('users');

  const renderCell = (column: string) => {
    switch (column) {
      case 'firstName':
        return user.firstName;
      case 'lastName':
        return user.lastName;
      case 'email':
        return user.email;
      case 'phone':
        return user.phone;
      case 'company':
        return user.company?.name || '—';
      case 'address':
        return user.address?.city || '—';
      case 'age':
        return user.age;
      default:
        return null;
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTableRowElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onClick(user);
    }
  };

  return (
    <tr
      onClick={() => onClick(user)}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="button"
      className={styles.clickableRow}
      aria-label={`${user.firstName} ${user.lastName}`}
    >
      {columns.map((col) => (
        <td key={col} data-label={t(col)}>
          {renderCell(col)}
        </td>
      ))}
    </tr>
  );
});

UserTableRow.displayName = 'UserTableRow';
