import type { Metadata } from 'next';

import { CalanandeFooter, CalanandeHeader } from '@/components/calanande';
import { ContactView } from '@/components/calanande/views/ContactView';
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
  const contactPage = siteConfig.pages['contact'];
  return buildMetadata({
    title: contactPage?.title ?? 'Contact',
    description: contactPage?.description ?? siteConfig.description,
    path: '/contact',
    locale: resolveLocale(locale),
  });
}

export default async function ContactPage({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale = resolveLocale(rawLocale);
  const contactPage = siteConfig.pages['contact'];
  const url = absoluteUrl('/contact', locale);

  return (
    <>
      <StructuredData
        id="webpage"
        schema={webPageSchema({
          name: contactPage?.title ?? 'Contact',
          description: contactPage?.description ?? siteConfig.description,
          url,
        })}
      />
      <StructuredData
        id="breadcrumb"
        schema={breadcrumbSchema([
          { name: siteConfig.name, url: absoluteUrl('/', locale) },
          { name: 'Contact', url },
        ])}
      />
      <CalanandeHeader />
      <ContactView />
      <CalanandeFooter />
    </>
  );
}
