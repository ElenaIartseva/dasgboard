'use client';
import { usePathname, useRouter } from 'next/navigation';
import { useLocale } from 'next-intl';
import styles from './LanguageSwitcher.module.scss';

export const LanguageSwitcher = () => {
  const pathname = usePathname();
  const router = useRouter();
  const currentLocale = useLocale();

  const switchLanguage = (newLocale: string) => {
    const newPathname = pathname.replace(/^\/(en|ru)/, `/${newLocale}`);
    router.replace(newPathname);
  };

  return (
    <div className={styles.switcher}>
      <button
        type="button"
        onClick={() => switchLanguage('en')}
        className={currentLocale === 'en' ? styles.active : ''}
        aria-pressed={currentLocale === 'en'}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => switchLanguage('ru')}
        className={currentLocale === 'ru' ? styles.active : ''}
        aria-pressed={currentLocale === 'ru'}
      >
        RU
      </button>
    </div>
  );
};
