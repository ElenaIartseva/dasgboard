'use client';
import { useState, memo, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { useToast } from '@/hooks/useToast';
import { useDebounce } from '@/hooks/useDebounce';
import { SearchFilterProps } from './SearchFilter.props';
import styles from './SearchFilter.module.scss';
import IconSearch from '@/public/icons/search.svg';

export const SearchFilter = memo(({ onSearch, initialQuery = '' }: SearchFilterProps) => {
  const [query, setQuery] = useState(initialQuery);
  const debouncedQuery = useDebounce(query, 500);
  const { showToast } = useToast();
  const t = useTranslations('filters');

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  useEffect(() => {
    if (debouncedQuery === initialQuery) return;
    if (debouncedQuery.length === 0 || debouncedQuery.length >= 2) {
      onSearch(debouncedQuery);
    }
  }, [debouncedQuery, initialQuery, onSearch]);

  const handleSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (query.length > 0 && query.length < 2) {
      showToast(t('minLength'), 'error');
    } else {
      onSearch(query);
    }
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={t('search')}
        aria-label={t('search')}
        minLength={2}
      />
      <button type="submit" aria-label={t('submit')}>
        <IconSearch className={styles.icon} />
      </button>
    </form>
  );
});

SearchFilter.displayName = 'SearchFilter';
