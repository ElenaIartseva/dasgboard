import { redirect } from 'next/navigation';
import { routing } from '@/i18n/routing';

type Locale = (typeof routing.locales)[number];

type RootPageProps = {
  params: Promise<{ locale: string }>;
};

export default async function RootPage({ params }: RootPageProps) {
  const { locale } = await params;
  const safeLocale = routing.locales.includes(locale as Locale)
    ? locale
    : routing.defaultLocale;

  redirect(`/${safeLocale}/users`);
}
