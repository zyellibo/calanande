import { redirect } from '@/i18n/navigation';
import { routing, type Locale } from '@/i18n/routing';

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function AboutRedirectPage({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale: Locale = routing.locales.includes(rawLocale as Locale)
    ? (rawLocale as Locale)
    : routing.defaultLocale;

  redirect({ href: '/story', locale });
}
