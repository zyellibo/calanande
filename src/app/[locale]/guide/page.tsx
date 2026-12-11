import type { Metadata } from 'next';

import { CalanandeFooter, CalanandeHeader } from '@/components/calanande';
import { CoffeeGuideView } from '@/components/calanande/views/CoffeeGuideView';
import { StructuredData } from '@/components/shared/StructuredData';
import { siteConfig } from '@/config/site';
import { routing, type Locale } from '@/i18n/routing';
import { absoluteUrl, buildMetadata } from '@/lib/seo';
import { breadcrumbSchema, webPageSchema } from '@/lib/structured-data';

type Props = {
  params: Promise<{ locale: string }>;
};

const resolveLocale = (value: string): Locale =>
  routing.locales.includes(value as Locale) ? (value as Locale) : routing.defaultLocale;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const guidePage = siteConfig.pages['guide'];
  return buildMetadata({
    title: guidePage?.title ?? 'Coffee Guide',
    description: guidePage?.description ?? siteConfig.description,
    path: '/guide',
    locale: resolveLocale(locale),
  });
}

export default async function CoffeeGuidePage({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale = resolveLocale(rawLocale);
  const guidePage = siteConfig.pages['guide'];
  const url = absoluteUrl('/guide', locale);

  return (
    <>
      <StructuredData
        id="webpage"
        schema={webPageSchema({
          name: guidePage?.title ?? 'Coffee Guide',
          description: guidePage?.description ?? siteConfig.description,
          url,
        })}
      />
      <StructuredData
        id="breadcrumb"
        schema={breadcrumbSchema([
          { name: siteConfig.name, url: absoluteUrl('/', locale) },
          { name: 'Coffee Guide', url },
        ])}
      />
      <CalanandeHeader />
      <CoffeeGuideView />
      <CalanandeFooter />
    </>
  );
}
