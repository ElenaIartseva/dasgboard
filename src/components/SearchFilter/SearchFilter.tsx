'use client';
import { useState, memo, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { useToast } from '@/hooks/useToast';
import styles from './SearchFilter.module.scss';
import IconSearch from '@/public/icons/search.svg';

interface SearchFilterProps {
  onSearch: (query: string) => void;
  initialQuery?: string;
}

export const SearchFilter = memo(({ onSearch, initialQuery = '' }: SearchFilterProps) => {
  const [query, setQuery] = useState(initialQuery);
  const { showToast } = useToast();
  const t = useTranslations('filters');

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  const handleSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (query.length > 0 && query.length < 2) {
      showToast('Search query must be at least 2 characters', 'error');
    } else {
      onSearch(query);
    }
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={t('search')}
      />
      <button type="submit">
        <IconSearch className={styles.icon} />
      </button>
    </form>
  );
});

SearchFilter.displayName = 'SearchFilter';