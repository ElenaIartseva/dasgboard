'use client';
import { usePathname } from 'next/navigation';
import styles from './LanguageSwitcher.module.scss';

export const LanguageSwitcher = () => {
  const pathname = usePathname();

  const getLocaleFromPath = () => {
    const match = pathname.match(/^\/(en|ru)/);
    return match ? match[1] : 'en';
  };
  const currentLocale = getLocaleFromPath();

  const switchLanguage = (newLocale: string) => {
    const newPathname = pathname.replace(/^\/(en|ru)/, `/${newLocale}`);
    window.location.href = newPathname;
  };

  return (
    <div className={styles.switcher}>
      <button
        onClick={() => switchLanguage('en')}
        className={currentLocale === 'en' ? styles.active : ''}
      >
        EN
      </button>
      <button
        onClick={() => switchLanguage('ru')}
        className={currentLocale === 'ru' ? styles.active : ''}
      >
        RU
      </button>
    </div>
  );
};
