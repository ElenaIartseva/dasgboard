import { memo } from 'react';
import { useTranslations } from 'next-intl';
import { UserTableHeaderProps } from './UserTable.props';

export const UserTableHeader = memo(({ columns }: UserTableHeaderProps) => {
  const t = useTranslations('users');
  return (
    <thead>
      <tr>
        {columns.map((col) => (
          <th key={col}>{t(col)}</th>
        ))}
      </tr>
    </thead>
  );
});

UserTableHeader.displayName = 'UserTableHeader';