'use client';

import {
  createContext,
  useContext,
  useTransition,
  useCallback,
  ReactNode,
} from 'react';
import { useRouter } from 'next/navigation';

interface NavigationPendingContextValue {
  isPending: boolean;
  navigate: (url: string) => void;
}

const NavigationPendingContext = createContext<NavigationPendingContextValue | null>(null);

export function NavigationPendingProvider({ children }: { children: ReactNode }) {
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const navigate = useCallback(
    (url: string) => {
      startTransition(() => {
        router.push(url);
      });
    },
    [router]
  );

  return (
    <NavigationPendingContext.Provider value={{ isPending, navigate }}>
      {children}
    </NavigationPendingContext.Provider>
  );
}

export function useNavigationPending() {
  const context = useContext(NavigationPendingContext);
  if (!context) {
    throw new Error('useNavigationPending must be used within NavigationPendingProvider');
  }
  return context;
}
