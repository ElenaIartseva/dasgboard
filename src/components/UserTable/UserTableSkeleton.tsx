import { memo } from 'react';
import { UserTableSkeletonProps } from './UserTable.props';
import styles from './UserTable.module.scss';

export const UserTableSkeleton = memo(({ rows = 5, columns = 7 }: UserTableSkeletonProps) => {
  return (
    <div className={styles.tableWrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            {Array.from({ length: columns }).map((_, i) => (
              <th key={i}>
                <div className={styles.skeletonHeader} />
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: rows }).map((_, rowIdx) => (
            <tr key={rowIdx}>
              {Array.from({ length: columns }).map((_, colIdx) => (
                <td key={colIdx}>
                  <div className={styles.skeletonCell} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
});

UserTableSkeleton.displayName = 'UserTableSkeleton';