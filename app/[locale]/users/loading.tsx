import { Header } from '@/components/Header/Header';
import { UsersContentSkeleton } from './UsersContentSkeleton';
import styles from './page.module.scss';

export default function Loading() {
  return (
    <div className={styles.dashboard}>
      <Header />
      <UsersContentSkeleton />
    </div>
  );
}
