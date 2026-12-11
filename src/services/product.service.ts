import config from '@payload-config';
import { getPayload } from 'payload';
import { cache } from 'react';

import { FALLBACK_PRODUCTS } from '@/config/calanande';
import type { Locale } from '@/i18n/routing';
import type { ProductVO } from '@/types/value-objects';

import { toProductVO } from './cms.mappers';

/**
 * Server-only product catalog service — reads Payload `products` collection through
 * the Local API and falls back to `FALLBACK_PRODUCTS` if D1 has not been seeded yet.
 * Never re-export this module from a client-imported barrel (`@/services`).
 */

const client = () => getPayload({ config });

const listPublished = cache(async (locale: Locale = 'id'): Promise<ProductVO[]> => {
  try {
    const payload = await client();
    const { docs } = await payload.find({
      collection: 'products',
      where: { status: { equals: 'published' } },
      sort: 'featuredOrder',
      locale,
      depth: 1,
      limit: 100,
      pagination: false,
    });
    if (docs.length > 0) return docs.map(toProductVO);
  } catch {
    // Unmigrated or unseeded local environment — fall back to static Calanande catalog.
  }
  return [...FALLBACK_PRODUCTS];
});

const getBySlug = cache(async (slug: string, locale: Locale = 'id'): Promise<ProductVO | null> => {
  try {
    const payload = await client();
    const { docs } = await payload.find({
      collection: 'products',
      where: {
        and: [{ slug: { equals: slug } }, { status: { equals: 'published' } }],
      },
      locale,
      depth: 1,
      limit: 1,
      pagination: false,
    });
    if (docs[0]) return toProductVO(docs[0]);
  } catch {
    // Fall through to static fallback lookup.
  }
  return FALLBACK_PRODUCTS.find((p) => p.slug === slug) ?? null;
});

const getProductSlugs = async (): Promise<{ slug: string; updatedAt: string }[]> => {
  try {
    const payload = await client();
    const { docs } = await payload.find({
      collection: 'products',
      where: { status: { equals: 'published' } },
      select: { slug: true, updatedAt: true },
      depth: 0,
      limit: 200,
      pagination: false,
    });
    if (docs.length > 0) {
      return docs.flatMap((d) => (d.slug ? [{ slug: d.slug, updatedAt: d.updatedAt }] : []));
    }
  } catch {
    // Fall back to static catalog slugs.
  }
  const now = new Date().toISOString();
  return FALLBACK_PRODUCTS.map((p) => ({ slug: p.slug, updatedAt: now }));
};

export const productService = {
  listPublished,
  getBySlug,
  getProductSlugs,
};
