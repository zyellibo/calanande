import type { Metadata } from 'next';
import { Suspense } from 'react';

import { CalanandeFooter, CalanandeHeader } from '@/components/calanande';
import { ShopView } from '@/components/calanande/views/ShopView';
import { StructuredData } from '@/components/shared/StructuredData';
import { siteConfig } from '@/config/site';
import { routing, type Locale } from '@/i18n/routing';
import { absoluteUrl, buildMetadata } from '@/lib/seo';
import { breadcrumbSchema, webPageSchema } from '@/lib/structured-data';
import { productService } from '@/services/product.service';

type Props = {
  params: Promise<{ locale: string }>;
};

const resolveLocale = (value: string): Locale =>
  routing.locales.includes(value as Locale) ? (value as Locale) : routing.defaultLocale;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const shopPage = siteConfig.pages['shop'];
  return buildMetadata({
    title: shopPage?.title ?? 'Shop & Katalog Produk',
    description: shopPage?.description ?? siteConfig.description,
    path: '/shop',
    locale: resolveLocale(locale),
  });
}

export default async function ShopPage({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale = resolveLocale(rawLocale);
  const products = await productService.listPublished(locale);
  const shopPage = siteConfig.pages['shop'];
  const url = absoluteUrl('/shop', locale);

  return (
    <>
      <StructuredData
        id="webpage"
        schema={webPageSchema({
          name: shopPage?.title ?? 'Shop',
          description: shopPage?.description ?? siteConfig.description,
          url,
        })}
      />
      <StructuredData
        id="breadcrumb"
        schema={breadcrumbSchema([
          { name: siteConfig.name, url: absoluteUrl('/', locale) },
          { name: 'Shop', url },
        ])}
      />
      <CalanandeHeader />
      <Suspense fallback={<div className="container-page py-16 text-sm">Memuat katalog...</div>}>
        <ShopView products={products} />
      </Suspense>
      <CalanandeFooter />
    </>
  );
}
