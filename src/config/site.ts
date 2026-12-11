/**
 * Central "company brain" — single source of truth for all SEO, GEO, and LLMs.txt.
 * Every field here propagates to: metadata, sitemap, robots.txt, structured data, llms.txt.
 */

import type { MetadataRoute } from 'next';

import { appUrl } from './app-url';

export type SitemapChangeFreq = NonNullable<MetadataRoute.Sitemap[number]['changeFrequency']>;

export interface PageConfig {
  /** URL path relative to root, e.g. '/story' */
  path: string;
  /** <title> for this page */
  title: string;
  /** Meta description — be specific: include what the visitor gains */
  description: string;
  /** Sitemap change frequency hint */
  changeFreq: SitemapChangeFreq;
  /** Sitemap priority 0.0–1.0 */
  priority: number;
}

export interface SiteConfig {
  name: string;
  tagline: string;
  description: string;
  url: string;
  ogImage: string;
  company: {
    legalName: string;
    foundedYear: number;
    industry: string;
    targetAudience: string;
    problemSolved: string;
    solution: string;
    keyBenefits: string[];
    contactEmail: string;
    socialLinks: {
      instagram?: string;
      tiktok?: string;
      whatsapp?: string;
    };
  };
  seo: {
    titleTemplate: string;
    defaultTitle: string;
    twitterHandle?: string;
    locale: string;
  };
  /** Registry of all public pages — drives sitemap + LLMs.txt page index */
  pages: Record<string, PageConfig>;
}

export const siteConfig: SiteConfig = {
  // ─── Core Identity ───────────────────────────────────────────────────────────
  name: 'Calanande',
  tagline: 'Urban Sanctuary — Kopi Spesialti Rumahan & Perlengkapan Seduh',
  description:
    'Calanande Specialty Coffee menghadirkan kopi 100% Robusta (200g) bersertifikat Halal Indonesia ID004100074114 dan perlengkapan seduh rumahan berkarakter Smooth, Balanced, dan Rich Aroma.',
  url: appUrl ?? 'https://calanande.id',

  // ─── Brand Assets ────────────────────────────────────────────────────────────
  ogImage: '/assets/images/8caceca8470e00d062098cc6.jpg',

  // ─── Company Details (drives Organization schema + LLMs.txt) ─────────────────
  company: {
    legalName: 'Calanande Specialty Coffee',
    foundedYear: 2024,
    industry: 'Specialty Coffee & Home Brewing Equipment',
    targetAudience:
      'Penikmat kopi rumahan di Indonesia, pemula seduh manual V60/tubruk, dan mitra bisnis (@calanandeforbusiness)',
    problemSolved:
      'Banyak penikmat kopi menginginkan kualitas seduhan kedai spesialti di rumah tanpa mesin mahal, proses rumit, atau informasi bahan baku yang kurang transparan.',
    solution:
      'Calanande menyediakan kopi bubuk single origin 100% Robusta 200g bersertifikat Halal Indonesia ID004100074114 dengan pilihan Light, Medium, dan Dark Roast serta perlengkapan seduh harian mulai Rp 22.500.',
    keyBenefits: [
      '100% Biji Kopi Pilihan Indonesia — diproses higienis dengan profil Smooth, Balanced, Rich Aroma',
      'Tersertifikasi Halal Indonesia ID004100074114',
      'Harga transparan mulai Rp 22.500 untuk Paper Filter V60 hingga Toples Kedap Udara 680ml',
      'Pesan cepat dan konsultasi langsung via WhatsApp, Instagram @calanande.cff, dan TikTok @calanande.coffee',
    ],
    contactEmail: 'hello@calanande.id',
    socialLinks: {
      instagram: 'https://www.instagram.com/calanande.cff/',
      tiktok: 'https://www.tiktok.com/@calanande.coffee',
    },
  },

  // ─── SEO Settings ────────────────────────────────────────────────────────────
  seo: {
    titleTemplate: '%s | Calanande Specialty Coffee',
    defaultTitle: 'Calanande Specialty Coffee — Urban Sanctuary',
    locale: 'id_ID',
  },

  // ─── Pages Registry ──────────────────────────────────────────────────────────
  pages: {
    home: {
      path: '/',
      title: 'Calanande Specialty Coffee — Urban Sanctuary',
      description:
        'Dari biji ke cangkir, penuh cerita. Kopi 100% Robusta (200g) Halal Indonesia ID004100074114, tumbler 500ml, paper filter V60, dan toples kedap udara.',
      changeFreq: 'weekly',
      priority: 1.0,
    },
    shop: {
      path: '/shop',
      title: 'Shop & Katalog Produk',
      description:
        'Jelajahi koleksi kopi 100% Robusta 200g, Tumbler 500ml (Rp 47.000), Mug 200ml, Paper Filter V60 01/02, dan Toples Calanande 680ml (Rp 60.000).',
      changeFreq: 'weekly',
      priority: 0.9,
    },
    story: {
      path: '/story',
      title: 'Our Story — Urban Sanctuary',
      description:
        'Kisah Calanande Specialty Coffee menghadirkan kejujuran bahan baku, presisi gilingan, dan ritual seduh kopi tenang di rumah.',
      changeFreq: 'monthly',
      priority: 0.8,
    },
    guide: {
      path: '/guide',
      title: 'Coffee Guide — Panduan Seduh Rumahan',
      description:
        'Panduan takaran kopi & air untuk Tubruk Harian, Pour Over V60, dan French Press lengkap dengan kalkulator rasio 1:15 dan tips penyimpanan.',
      changeFreq: 'monthly',
      priority: 0.8,
    },
    contact: {
      path: '/contact',
      title: 'Hubungi Calanande',
      description:
        'Konsultasi varian kopi, pemesanan eceran via WhatsApp, dan pengadaan bisnis (@calanandeforbusiness) bersama tim Calanande di Jakarta.',
      changeFreq: 'monthly',
      priority: 0.7,
    },
  },
};
