'use client';
import { useTheme } from '@/contexts/ThemeContext';
import styles from './ThemeSwitcher.module.scss';
import IconDay from '@/public/icons/sun.svg';
import IconNight from '@/public/icons/moon.svg';

export const ThemeSwitcher = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button onClick={toggleTheme} className={styles.switcher} aria-label="Switch theme">
      {theme === 'light' ? <IconNight className={styles.icon}/> : <IconDay className={styles.icon}/>}
    </button>
  );
};