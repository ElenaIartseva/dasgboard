import { UserListItem } from '@/types/user';

export function computeAvgAge(users: UserListItem[]): number {
  if (!users.length) return 0;
  return users.reduce((acc, user) => acc + user.age, 0) / users.length;
}

export function computeUniqueCompaniesCount(users: UserListItem[]): number {
  return new Set(users.map((user) => user.company?.name).filter(Boolean)).size;
}
