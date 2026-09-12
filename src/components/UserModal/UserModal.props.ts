import { UserListItem } from '@/types/user';

export interface UserModalProps {
  user: UserListItem | null;
  isOpen: boolean;
  onClose: () => void;
}
