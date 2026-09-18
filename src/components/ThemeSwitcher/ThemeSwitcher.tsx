'use client';
import { useTheme } from '@/contexts/ThemeContext';
import { useTranslations } from 'next-intl';
import styles from './ThemeSwitcher.module.scss';
import IconDay from '@/public/icons/sun.svg';
import IconNight from '@/public/icons/moon.svg';

export const ThemeSwitcher = () => {
  const { theme, toggleTheme } = useTheme();
  const t = useTranslations('theme');

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={styles.switcher}
      aria-label={theme === 'light' ? t('switchToDark') : t('switchToLight')}
    >
      {theme === 'light' ? <IconNight className={styles.icon} /> : <IconDay className={styles.icon} />}
    </button>
  );
};
