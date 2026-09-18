'use client';
import { useEffect, useTransition } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';
import { routing } from '@/i18n/routing';
import styles from './LanguageSwitcher.module.scss';

const localePrefix = new RegExp(`^/(${routing.locales.join('|')})`);

function localeHref(pathname: string, locale: string) {
  const nextPath = pathname.replace(localePrefix, `/${locale}`);
  const query = typeof window === 'undefined' ? '' : window.location.search;
  return `${nextPath}${query}`;
}

function replaceLocale(href: string, replace: (url: string) => void) {
  const go = () => replace(href);

  if (typeof document !== 'undefined' && typeof document.startViewTransition === 'function') {
    document.startViewTransition(go);
    return;
  }

  go();
}

export const LanguageSwitcher = () => {
  const pathname = usePathname();
  const router = useRouter();
  const currentLocale = useLocale();
  const t = useTranslations('language');
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    for (const locale of routing.locales) {
      if (locale === currentLocale) continue;
      router.prefetch(localeHref(pathname, locale));
    }
  }, [currentLocale, pathname, router]);

  const switchLanguage = (newLocale: string) => {
    if (newLocale === currentLocale || isPending) return;

    const href = localeHref(pathname, newLocale);
    startTransition(() => {
      replaceLocale(href, (url) => router.replace(url, { scroll: false }));
    });
  };

  return (
    <div
      className={`${styles.switcher} ${isPending ? styles.pending : ''}`}
      role="group"
      aria-label={t('label')}
      aria-busy={isPending}
    >
      {routing.locales.map((locale) => (
        <button
          key={locale}
          type="button"
          onClick={() => switchLanguage(locale)}
          className={currentLocale === locale ? styles.active : ''}
          aria-pressed={currentLocale === locale}
          aria-label={t(locale)}
          disabled={isPending}
        >
          {locale.toUpperCase()}
        </button>
      ))}
    </div>
  );
};
