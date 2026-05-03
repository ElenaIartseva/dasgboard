import { useState, useEffect, useMemo, useCallback } from 'react';
import { fetchUsers, searchUsers } from '@/types/api';
import { User } from '@/types/user';
import { useDebounce } from './useDebounce';
import { useToast } from './useToast';
import { useSearchParamsState } from './useSearchParamsState';

export const useUsers = (initialLimit = 10) => {
  const [skip, setSkip] = useSearchParamsState('skip', '0');
  const [users, setUsers] = useState<User[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const debouncedSearch = useDebounce(searchQuery, 500);
  const { showToast } = useToast();
  const limit = initialLimit;
  const currentSkip = parseInt(skip, 10);

  const loadUsers = useCallback(async () => {
    setLoading(true);
    try {
      let data;
      if (debouncedSearch) {
        data = await searchUsers(debouncedSearch, limit, currentSkip);
      } else {
        data = await fetchUsers(limit, currentSkip);
      }
      setUsers(data.users);
      setTotal(data.total);
    } catch (error) {
      showToast(error instanceof Error ? error.message : 'Failed to load users', 'error');
    } finally {
      setLoading(false);
    }
  }, [limit, currentSkip, debouncedSearch, showToast]);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  const avgAge = useMemo(() => {
    if (!users.length) return 0;
    return users.reduce((acc, u) => acc + u.age, 0) / users.length;
  }, [users]);

  const uniqueCompaniesCount = useMemo(() => {
    return new Set(users.map((u) => u.company?.name).filter(Boolean)).size;
  }, [users]);

  const handlePageChange = useCallback((newSkip: number) => {
    setSkip(String(newSkip));
  }, [setSkip]);

  return {
    users,
    total,
    skip: currentSkip,
    limit,
    loading,
    avgAge,
    uniqueCompaniesCount,
    handlePageChange,
    setSearchQuery,
    searchQuery,
  };
};