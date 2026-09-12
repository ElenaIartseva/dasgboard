'use client';

import { createContext, useContext, ReactNode } from 'react';
import { UserListItem } from '@/types/user';

interface UserModalContextValue {
  openUser: (user: UserListItem) => void;
}

const UserModalContext = createContext<UserModalContextValue | null>(null);

export function UserModalProvider({
  children,
  openUser,
}: {
  children: ReactNode;
  openUser: (user: UserListItem) => void;
}) {
  return (
    <UserModalContext.Provider value={{ openUser }}>
      {children}
    </UserModalContext.Provider>
  );
}

export function useUserModal() {
  const context = useContext(UserModalContext);
  if (!context) {
    throw new Error('useUserModal must be used within UserModalProvider');
  }
  return context;
}
