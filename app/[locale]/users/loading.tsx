import { Spinner } from '@/src/components/Spinner/Spinner';
import styles from './page.module.scss';

export default function Loading() {
  return (
    <div className={styles.dashboard}>
      <div style={{ display: 'flex', justifyContent: 'center', padding: '3rem' }}>
        <Spinner />
      </div>
    </div>
  );
}