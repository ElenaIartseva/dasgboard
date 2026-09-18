import { useSearchParams, usePathname } from 'next/navigation';
import { useCallback } from 'react';
import { useNavigationPending } from '@/contexts/NavigationPendingContext';

export function useTransitionSearchParams() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { navigate } = useNavigationPending();

  return useCallback(
    (updates: Record<string, string | null>) => {
      const params = new URLSearchParams(searchParams.toString());
      for (const [key, value] of Object.entries(updates)) {
        if (value === null || value === '') {
          params.delete(key);
        } else {
          params.set(key, value);
        }
      }
      const query = params.toString();
      navigate(query ? `${pathname}?${query}` : pathname);
    },
    [pathname, searchParams, navigate]
  );
}
