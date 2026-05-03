import { User } from '@/types/user';

export interface UserModalProps {
  user: User | null;
  isOpen: boolean;
  onClose: () => void;
}