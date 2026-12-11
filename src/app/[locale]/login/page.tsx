import type { Metadata } from 'next';

import { CalanandeFooter, CalanandeHeader } from '@/components/calanande';
import { LoginView } from '@/components/calanande/views/LoginView';
import { StructuredData } from '@/components/shared/StructuredData';
import { siteConfig } from '@/config/site';
import { routing, type Locale } from '@/i18n/routing';
import { absoluteUrl, buildMetadata } from '@/lib/seo';
import { webPageSchema } from '@/lib/structured-data';

type Props = {
  params: Promise<{ locale: string }>;
};

const resolveLocale = (value: string): Locale =>
  routing.locales.includes(value as Locale) ? (value as Locale) : routing.defaultLocale;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata({
    title: 'Masuk Akun',
    description:
      'Masuk ke akun Calanande untuk menyimpan alamat pengiriman dan melacak riwayat pesanan.',
    path: '/login',
    locale: resolveLocale(locale),
    noIndex: true,
  });
}

export default async function LoginPage({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale = resolveLocale(rawLocale);
  const url = absoluteUrl('/login', locale);

  return (
    <>
      <StructuredData
        id="webpage"
        schema={webPageSchema({
          name: `Masuk Akun | ${siteConfig.name}`,
          description: 'Halaman masuk akun pelanggan Calanande Specialty Coffee.',
          url,
        })}
      />
      <CalanandeHeader />
      <LoginView />
      <CalanandeFooter />
    </>
  );
}
