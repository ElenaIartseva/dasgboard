'use client';
import { useEffect } from 'react';
import { useToast } from '@/hooks/useToast';
import styles from './page.module.scss';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const { showToast } = useToast();

  useEffect(() => {
    showToast(error.message || 'Failed to load users', 'error');
  }, [error, showToast]);

  return (
    <div className={styles.dashboard}>
      <div style={{ textAlign: 'center', padding: '2rem' }}>
        <h2>Something went wrong!</h2>
        <button
          onClick={reset}
          style={{ marginTop: '1rem', padding: '0.5rem 1rem' }}
        >
          Try again
        </button>
      </div>
    </div>
  );
} 