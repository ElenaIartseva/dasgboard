import { User } from '@/types/user';

export interface UserTableProps {
  users?: User[];
  onUserClick?: (user: User) => void;
  loading?: boolean;
}

export interface UserTableHeaderProps {
  columns: string[];
}

export interface UserTableRowProps {
  user: User;
  onClick: (user: User) => void;
  columns: string[];
}

export interface UserTableSkeletonProps {
  rows?: number;
  columns?: number;
}
