
import Link from 'next/link';
import { useLocale } from 'next-intl';
import { HeaderProps } from './Header.props';
import styles from './Header.module.scss';

export const Header = ({ children }: HeaderProps) => {
  const locale = useLocale();

  return (
    <header className={styles.header}>
      <div className={styles.logo}>
        <Link href={`/${locale}/users`}>Dashboard</Link>
      </div>
      <div className={styles.actions}>
        {children}
      </div>
    </header>
  );
};