import type { MetadataRoute } from 'next';

import { siteConfig } from '@/config/site';
import { routing } from '@/i18n/routing';
import { absoluteUrl } from '@/lib/seo';
import { cmsService } from '@/services/cms.service';
import { productService } from '@/services/product.service';

export const revalidate = 3600;

/**
 * Sitemap = static pages from siteConfig.pages + published CMS pages + published products.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries: MetadataRoute.Sitemap = [];
  const known = new Set<string>();

  for (const page of Object.values(siteConfig.pages)) {
    known.add(page.path);
    for (const locale of routing.locales) {
      entries.push({
        url: absoluteUrl(page.path, locale),
        lastModified: new Date(),
        changeFrequency: page.changeFreq,
        priority: page.priority,
      });
    }
  }

  const [cmsPages, products] = await Promise.all([
    cmsService.getPageSlugs().catch(() => []),
    productService.getProductSlugs().catch(() => []),
  ]);

  for (const { slug, updatedAt } of cmsPages) {
    const path = slug === 'home' ? '/' : `/${slug}`;
    if (known.has(path)) continue;
    for (const locale of routing.locales) {
      entries.push({
        url: absoluteUrl(path, locale),
        lastModified: new Date(updatedAt),
        changeFrequency: 'weekly',
        priority: 0.7,
      });
    }
  }

  for (const { slug, updatedAt } of products) {
    const path = `/product/${slug}`;
    if (known.has(path)) continue;
    for (const locale of routing.locales) {
      entries.push({
        url: absoluteUrl(path, locale),
        lastModified: new Date(updatedAt),
        changeFrequency: 'weekly',
        priority: 0.85,
      });
    }
  }

  return entries;
}
