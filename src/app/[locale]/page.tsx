import type { Metadata } from 'next';

import { CalanandeFooter, CalanandeHeader } from '@/components/calanande';
import { HomeView } from '@/components/calanande/views/HomeView';
import { StructuredData } from '@/components/shared/StructuredData';
import { siteConfig } from '@/config/site';
import { routing, type Locale } from '@/i18n/routing';
import { absoluteUrl, buildMetadata } from '@/lib/seo';
import { organizationSchema, webPageSchema } from '@/lib/structured-data';
import { productService } from '@/services/product.service';

type Props = {
  params: Promise<{ locale: string }>;
};

const resolveLocale = (value: string): Locale =>
  routing.locales.includes(value as Locale) ? (value as Locale) : routing.defaultLocale;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const resolved = resolveLocale(locale);
  const homePage = siteConfig.pages['home'];
  const metadata = buildMetadata({
    title: homePage?.title ?? siteConfig.seo.defaultTitle,
    description: homePage?.description ?? siteConfig.description,
    path: '/',
    locale: resolved,
  });
  return { ...metadata, title: { absolute: homePage?.title ?? siteConfig.seo.defaultTitle } };
}

export default async function HomePage({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale = resolveLocale(rawLocale);
  const products = await productService.listPublished(locale);
  const homePage = siteConfig.pages['home'];
  const url = absoluteUrl('/', locale);

  return (
    <>
      <StructuredData id="org" schema={organizationSchema()} />
      <StructuredData
        id="webpage"
        schema={webPageSchema({
          name: homePage?.title ?? siteConfig.name,
          description: homePage?.description ?? siteConfig.description,
          url,
        })}
      />
      <CalanandeHeader />
      <HomeView products={products} />
      <CalanandeFooter isHome />
    </>
  );
}
