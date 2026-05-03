import { useSearchParams, usePathname, useRouter } from 'next/navigation';
import { useCallback } from 'react';

export function useSearchParamsState(name: string, defaultValue: string = '0') {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();

  const value = searchParams.get(name) || defaultValue;

  const setValue = useCallback((newValue: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set(name, newValue);
    router.push(`${pathname}?${params.toString()}`);
  }, [name, pathname, router, searchParams]);

  return [value, setValue] as const;
}