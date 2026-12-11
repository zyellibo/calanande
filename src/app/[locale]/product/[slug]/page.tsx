import type { Metadata } from 'next';
import { ArrowLeft } from 'lucide-react';

import { CalanandeFooter, CalanandeHeader } from '@/components/calanande';
import { ProductDetailView } from '@/components/calanande/views/ProductDetailView';
import { StructuredData } from '@/components/shared/StructuredData';
import { siteConfig } from '@/config/site';
import { Link } from '@/i18n/navigation';
import { routing, type Locale } from '@/i18n/routing';
import { absoluteUrl, buildMetadata } from '@/lib/seo';
import { breadcrumbSchema, webPageSchema } from '@/lib/structured-data';
import { productService } from '@/services/product.service';

type Props = {
  params: Promise<{ locale: string; slug: string }>;
  searchParams: Promise<{ angle?: string }>;
};

const resolveLocale = (value: string): Locale =>
  routing.locales.includes(value as Locale) ? (value as Locale) : routing.defaultLocale;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params;
  const locale = resolveLocale(rawLocale);
  const product = await productService.getBySlug(slug, locale);

  if (!product) {
    return buildMetadata({
      title: 'Produk tidak ditemukan',
      path: `/product/${slug}`,
      locale,
      noIndex: true,
    });
  }

  return buildMetadata({
    title: product.name,
    description: product.detailSummary || product.shortDesc,
    path: `/product/${product.slug}`,
    locale,
    ...(product.images[0]?.url ? { ogImage: product.images[0].url } : {}),
  });
}

export default async function ProductDetailPage({ params, searchParams }: Props) {
  const { locale: rawLocale, slug } = await params;
  const { angle } = await searchParams;
  const locale = resolveLocale(rawLocale);

  const [product, allProducts] = await Promise.all([
    productService.getBySlug(slug, locale),
    productService.listPublished(locale),
  ]);

  if (!product) {
    return (
      <>
        <CalanandeHeader />
        <main className="bg-background px-6 py-18">
          <div className="container-page max-w-[540px] text-center">
            <h1 className="font-display mb-2.5 text-[34px]">Produk tidak ditemukan</h1>
            <p className="text-foreground-muted mb-5.5 text-[14.5px]">
              Produk yang Anda cari tidak tersedia atau tautan telah berubah.
            </p>
            <Link
              href="/shop"
              className="bg-primary text-primary-foreground inline-flex h-10.5 items-center gap-2 rounded-full px-5.5 text-[13.5px] font-semibold"
            >
              <ArrowLeft size={15} />
              <span>Kembali ke Katalog</span>
            </Link>
          </div>
        </main>
        <CalanandeFooter />
      </>
    );
  }

  const parsedAngle = Number(angle ?? 0);
  const initialAngle = Number.isFinite(parsedAngle) ? parsedAngle : 0;
  const relatedProducts = allProducts.filter((p) => p.slug !== product.slug).slice(0, 3);
  const url = absoluteUrl(`/product/${product.slug}`, locale);

  return (
    <>
      <StructuredData
        id="webpage"
        schema={webPageSchema({
          name: product.name,
          description: product.detailSummary || product.shortDesc,
          url,
        })}
      />
      <StructuredData
        id="breadcrumb"
        schema={breadcrumbSchema([
          { name: siteConfig.name, url: absoluteUrl('/', locale) },
          { name: 'Shop', url: absoluteUrl('/shop', locale) },
          { name: product.name, url },
        ])}
      />
      <CalanandeHeader />
      <ProductDetailView
        product={product}
        relatedProducts={relatedProducts}
        initialAngle={initialAngle}
      />
      <CalanandeFooter />
    </>
  );
}
