'use client';

import { memo } from 'react';
import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import { useNavigationPending } from '@/contexts/NavigationPendingContext';
import { PaginationProps } from './Pagination.props';
import styles from './Pagination.module.scss';

export const Pagination = memo(({ total, limit, currentSkip, onPageChange }: PaginationProps) => {
  const totalPages = Math.ceil(total / limit);
  const currentPage = currentSkip / limit + 1;
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { navigate } = useNavigationPending();

  if (totalPages <= 1) return null;

  const createPageUrl = (page: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('skip', String((page - 1) * limit));
    return `${pathname}?${params.toString()}`;
  };

  const handleClick = (page: number, e: React.MouseEvent) => {
    if (page < 1 || page > totalPages) {
      e.preventDefault();
      return;
    }

    if (onPageChange) {
      e.preventDefault();
      onPageChange((page - 1) * limit);
      return;
    }

    e.preventDefault();
    navigate(createPageUrl(page));
  };

  const renderPageNumbers = () => {
    const pages = [];
    const maxVisible = 5;
    let start = Math.max(1, currentPage - Math.floor(maxVisible / 2));
    const end = Math.min(totalPages, start + maxVisible - 1);
    if (end - start + 1 < maxVisible) start = Math.max(1, end - maxVisible + 1);

    for (let i = start; i <= end; i++) {
      pages.push(
        <Link
          key={i}
          href={createPageUrl(i)}
          onClick={(e) => handleClick(i, e)}
          className={i === currentPage ? styles.active : ''}
          aria-current={i === currentPage ? 'page' : undefined}
        >
          {i}
        </Link>
      );
    }
    return pages;
  };

  return (
    <nav className={styles.pagination} aria-label="Pagination">
      <Link
        href={createPageUrl(currentPage - 1)}
        onClick={(e) => handleClick(currentPage - 1, e)}
        className={currentPage === 1 ? styles.disabled : ''}
        aria-disabled={currentPage === 1}
      >
        ←
      </Link>
      {renderPageNumbers()}
      <Link
        href={createPageUrl(currentPage + 1)}
        onClick={(e) => handleClick(currentPage + 1, e)}
        className={currentPage === totalPages ? styles.disabled : ''}
        aria-disabled={currentPage === totalPages}
      >
        →
      </Link>
    </nav>
  );
});

Pagination.displayName = 'Pagination';
