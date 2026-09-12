import { useSearchParams, usePathname, useRouter } from 'next/navigation';
import { useCallback } from 'react';
import { useNavigationPending } from '@/contexts/NavigationPendingContext';
export { parseSkipParam } from '@/utils/searchParams';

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

export function useSearchParamsState(name: string, defaultValue: string = '0') {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();

  const value = searchParams.get(name) ?? defaultValue;

  const setValue = useCallback((newValue: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set(name, newValue);
    router.push(`${pathname}?${params.toString()}`);
  }, [name, pathname, router, searchParams]);

  return [value, setValue] as const;
}

export function useUpdateSearchParams() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();

  return useCallback((updates: Record<string, string | null>) => {
    const params = new URLSearchParams(searchParams.toString());
    for (const [key, value] of Object.entries(updates)) {
      if (value === null || value === '') {
        params.delete(key);
      } else {
        params.set(key, value);
      }
    }
    const query = params.toString();
    router.push(query ? `${pathname}?${query}` : pathname);
  }, [pathname, router, searchParams]);
}
