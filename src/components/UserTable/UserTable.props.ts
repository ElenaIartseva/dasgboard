import { UserListItem } from '@/types/user';

export interface UserTableProps {
  users?: UserListItem[];
  onUserClick?: (user: UserListItem) => void;
  loading?: boolean;
}

export interface UserTableHeaderProps {
  columns: string[];
}

export interface UserTableRowProps {
  user: UserListItem;
  onClick: (user: UserListItem) => void;
  columns: string[];
}

export interface UserTableSkeletonProps {
  rows?: number;
  columns?: number;
}
