import type { Metadata } from 'next';

import { CalanandeFooter, CalanandeHeader } from '@/components/calanande';
import { CartView } from '@/components/calanande/views/CartView';
import { StructuredData } from '@/components/shared/StructuredData';
import { siteConfig } from '@/config/site';
import { routing, type Locale } from '@/i18n/routing';
import { absoluteUrl, buildMetadata } from '@/lib/seo';
import { webPageSchema } from '@/lib/structured-data';
import { productService } from '@/services/product.service';

type Props = {
  params: Promise<{ locale: string }>;
};

const resolveLocale = (value: string): Locale =>
  routing.locales.includes(value as Locale) ? (value as Locale) : routing.defaultLocale;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata({
    title: 'Keranjang Belanja',
    description:
      'Periksa produk pilihan Anda dan lanjutkan pemesanan via WhatsApp atau pembayaran online.',
    path: '/cart',
    locale: resolveLocale(locale),
    noIndex: true,
  });
}

export default async function CartPage({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale = resolveLocale(rawLocale);
  const products = await productService.listPublished(locale);
  const url = absoluteUrl('/cart', locale);

  return (
    <>
      <StructuredData
        id="webpage"
        schema={webPageSchema({
          name: `Keranjang Belanja | ${siteConfig.name}`,
          description: 'Keranjang belanja dan checkout Calanande Specialty Coffee.',
          url,
        })}
      />
      <CalanandeHeader />
      <CartView products={products} />
      <CalanandeFooter />
    </>
  );
}
