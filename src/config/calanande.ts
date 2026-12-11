import type { Locale } from '@/i18n/routing';
import type { ProductVO } from '@/types/value-objects';

export const CALANANDE_CONFIG = {
  brandName: 'CALANANDE',
  brandTag: 'Specialty Coffee',
  tagline: 'Urban Sanctuary',
  halalId: 'ID004100074114',
  halalLabel: 'Halal Indonesia ID004100074114',
  logoUrl: '/assets/images/c030781a8b6a17624db8db52.png',
  channels: {
    whatsappNumber: '6281234567890',
    whatsappDisplay: '+62 812-3456-7890 (Admin Resmi)',
    instagramHandle: 'calanande.cff',
    instagramUrl: 'https://www.instagram.com/calanande.cff/',
    tiktokHandle: 'calanande.coffee',
    tiktokUrl: 'https://www.tiktok.com/@calanande.coffee',
    businessHandle: '@calanandeforbusiness',
    email: 'hello@calanande.id',
    emailDisplay: 'hello@calanande.id',
    hoursDisplay: 'Senin – Sabtu, 09.00 – 17.00 WIB',
    hoursDisplayEn: 'Monday – Saturday, 09:00 – 17:00 WIB',
    addressDisplay: 'Jakarta, Indonesia (Studio & Pengiriman)',
    addressDisplayEn: 'Jakarta, Indonesia (Studio & Fulfillment)',
  },
  promoCodes: {
    SEDUHSERU: { code: 'SEDUHSERU', discountAmount: 10000, label: 'Potongan Rp 10.000' },
    CALANANDE10: { code: 'CALANANDE10', discountPercent: 10, label: 'Diskon 10%' },
  },
} as const;

export type PromoCodeKey = keyof typeof CALANANDE_CONFIG.promoCodes;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${CALANANDE_CONFIG.channels.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function formatRupiah(amount: number | null, locale: Locale = 'id'): string {
  if (amount === null) return locale === 'en' ? 'Ask Admin (WA)' : 'Tanya Admin (WA)';
  return 'Rp ' + amount.toLocaleString('id-ID');
}

export interface SocialFeedItem {
  id: string;
  tag: string;
  title: string;
  image: string;
  fallback: string;
  href: string;
  isInternal?: boolean;
  mode: 'dark' | 'dark-gold' | 'light-stage';
}

export const SOCIAL_FEED: readonly SocialFeedItem[] = [
  {
    id: 'feed-1',
    tag: 'TikTok · 13.4K',
    title: 'Quality in Every Grind',
    image:
      'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=700&auto=format&fit=crop&q=80',
    fallback: '/assets/images/e5329028041187ac7dec2b7b.jpg',
    href: 'https://www.tiktok.com/@calanande.coffee',
    mode: 'dark',
  },
  {
    id: 'feed-2',
    tag: 'TikTok · 12.4K',
    title: 'Roasted with Passion',
    image:
      'https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=700&auto=format&fit=crop&q=80',
    fallback: '/assets/images/e5329028041187ac7dec2b7b.jpg',
    href: 'https://www.tiktok.com/@calanande.coffee',
    mode: 'dark',
  },
  {
    id: 'feed-3',
    tag: 'TikTok · 6.9K',
    title: 'Fine, Medium, atau Coarse?',
    image:
      'https://images.unsplash.com/photo-1511920170033-f8396924c348?w=700&auto=format&fit=crop&q=80',
    fallback: '/assets/images/0edb9394fb2096e901fe974f.jpg',
    href: 'https://www.tiktok.com/@calanande.coffee',
    mode: 'dark',
  },
  {
    id: 'feed-4',
    tag: 'Instagram · Edukasi',
    title: 'Beda Roast Level: Light – Dark',
    image:
      'https://images.unsplash.com/photo-1497515114629-f71d768fd07c?w=700&auto=format&fit=crop&q=80',
    fallback: '/assets/images/2fd1be241ae5990544be95fe.jpg',
    href: 'https://www.instagram.com/calanande.cff/',
    mode: 'dark',
  },
  {
    id: 'feed-5',
    tag: 'Foto Produk Resmi',
    title: '100% Robusta · Halal Resmi',
    image: '/assets/images/8caceca8470e00d062098cc6.jpg',
    fallback: '/assets/images/8caceca8470e00d062098cc6.jpg',
    href: '/product/calanande-100-robusta-200g',
    isInternal: true,
    mode: 'dark-gold',
  },
  {
    id: 'feed-6',
    tag: 'TikTok · Tips Seduh',
    title: '1x Pouring vs 2x Pouring',
    image:
      'https://plus.unsplash.com/premium_photo-1667621221108-d9ff42adee84?w=700&auto=format&fit=crop&q=80',
    fallback: '/assets/images/cabc53324d6d3416c7514fab.jpg',
    href: 'https://www.tiktok.com/@calanande.coffee',
    mode: 'dark',
  },
  {
    id: 'feed-7',
    tag: 'Sudut Kemasan 200g',
    title: 'Panduan Ikon V60 Kemasan',
    image: '/assets/images/37138d6fffc405b9b1fe35b1.png',
    fallback: '/assets/images/37138d6fffc405b9b1fe35b1.png',
    href: '/product/calanande-100-robusta-200g',
    isInternal: true,
    mode: 'light-stage',
  },
  {
    id: 'feed-8',
    tag: 'Instagram Bisnis',
    title: 'Solusi @calanandeforbusiness',
    image:
      'https://images.unsplash.com/photo-1758221052634-33f352d1318b?w=700&auto=format&fit=crop&q=80',
    fallback: '/assets/images/b2bf4137312ffa7f72cb27e4.png',
    href: '/contact',
    isInternal: true,
    mode: 'dark',
  },
];

export interface BrewMethod {
  id: string;
  name: string;
  nameEn: string;
  grind: string;
  grindEn: string;
  grindShort: string;
  grindShortEn: string;
  coffeeGrams: number;
  waterMl: number;
  temp: string;
  time: string;
  timeEn: string;
  steps: string;
  stepsEn: string;
}

export const BREW_METHODS: readonly BrewMethod[] = [
  {
    id: 'tubruk',
    name: 'Tubruk Harian',
    nameEn: 'Daily Tubruk',
    grind: 'Gilingan Halus',
    grindEn: 'Fine Grind',
    grindShort: 'Halus',
    grindShortEn: 'Fine',
    coffeeGrams: 12,
    waterMl: 180,
    temp: '±92°C',
    time: '3–4 menit',
    timeEn: '3–4 mins',
    steps:
      'Tuang air panas perlahan, aduk merata, lalu diamkan 3–4 menit hingga ampas turun sebelum dinikmati.',
    stepsEn:
      'Pour hot water gently, stir evenly, and let steep for 3–4 minutes until grounds settle before enjoying.',
  },
  {
    id: 'v60',
    name: 'Pour Over V60',
    nameEn: 'Pour Over V60',
    grind: 'Gilingan Sedang',
    grindEn: 'Medium Grind',
    grindShort: 'Sedang',
    grindShortEn: 'Medium',
    coffeeGrams: 15,
    waterMl: 225,
    temp: '±90°C',
    time: '2:30 – 3:00 menit',
    timeEn: '2:30 – 3:00 mins',
    steps:
      'Bilas filter, lakukan blooming 45ml selama 30 detik, lalu tuang sisa air melingkar hingga 225ml.',
    stepsEn:
      'Rinse paper filter, bloom with 45ml for 30 seconds, then pour in slow concentric circles up to 225ml.',
  },
  {
    id: 'french-press',
    name: 'French Press',
    nameEn: 'French Press',
    grind: 'Gilingan Kasar',
    grindEn: 'Coarse Grind',
    grindShort: 'Kasar',
    grindShortEn: 'Coarse',
    coffeeGrams: 18,
    waterMl: 270,
    temp: '±92°C',
    time: '4:00 menit',
    timeEn: '4:00 mins',
    steps:
      'Rendam kopi giling kasar 4 menit, tekan plunger perlahan, lalu segera tuang ke cangkir.',
    stepsEn:
      'Steep coarse grounds for 4 minutes, press the plunger gently, and decant immediately into your cup.',
  },
];

/**
 * Fallback Calanande product catalog used when D1 has not been seeded yet,
 * and shared as the canonical source for the CMS seeder.
 */
export const FALLBACK_PRODUCTS: readonly ProductVO[] = [
  {
    id: 'robusta-200g',
    slug: 'calanande-100-robusta-200g',
    name: 'Calanande 100% Robusta (200g)',
    shortName: 'Calanande 100% Robusta',
    category: 'kopi',
    categoryMeta: 'Kopi Bubuk · Single Origin',
    shopMeta: 'Foto Resmi · Single Origin',
    mobileMeta: 'Foto Resmi · Single Origin',
    shortDesc: 'Smooth, Balanced, Rich · Light–Medium–Dark Roast.',
    detailSummary:
      'Kopi bubuk single origin 200g dari biji kopi pilihan Indonesia, diproses higienis untuk karakter rasa Smooth, Balanced, dan Rich Aroma.',
    price: null,
    availabilityLabel: 'Kemasan Pouch 200g',
    images: [
      {
        url: '/assets/images/8caceca8470e00d062098cc6.jpg',
        alt: 'Calanande 100% Robusta (200g) — Tampilan Utama',
        angleLabel: 'Tampilan Utama',
      },
      {
        url: '/assets/images/37138d6fffc405b9b1fe35b1.png',
        alt: 'Calanande 100% Robusta (200g) — Sisi Panduan V60',
        angleLabel: 'Sisi Panduan V60',
      },
      {
        url: '/assets/images/6b6137bab58a6b92180bc040.png',
        alt: 'Calanande 100% Robusta (200g) — Sisi Keunggulan',
        angleLabel: 'Sisi Keunggulan',
      },
    ],
    placeholderIcon: 'coffee',
    isNew: true,
    featuredOrder: 1,
    variantsLabel: 'Pilih Level Sangrai',
    variantsHint: 'Tersedia 3 opsi sangrai',
    variants: [
      { id: 'light', label: 'Light Roast', sublabel: 'Cerah & ringan' },
      { id: 'medium', label: 'Medium Roast', sublabel: 'Seimbang & halus' },
      { id: 'dark', label: 'Dark Roast', sublabel: 'Tebal & pekat' },
    ],
    specs: [
      { label: 'Komposisi', value: '100% Biji Kopi Robusta Pilihan' },
      { label: 'Berat Bersih', value: '200 gram (Kemasan Pouch Resmi)' },
      { label: 'Profil Rasa', value: 'Smooth · Balanced · Rich Aroma' },
      { label: 'Sertifikasi Halal', value: 'Halal Indonesia ID004100074114' },
    ],
  },
  {
    id: 'tumbler-500ml',
    slug: 'tumbler-calanande-500ml',
    name: 'Tumbler Calanande 500ml',
    shortName: 'Tumbler Calanande 500ml',
    category: 'drinkware',
    categoryMeta: 'Drinkware · 500ml',
    shopMeta: 'List Harga · Drinkware',
    mobileMeta: 'Drinkware · 500ml',
    shortDesc: 'Tumbler stainless praktis menjaga suhu seduhan.',
    detailSummary:
      'Tumbler stainless berkapasitas 500ml yang praktis menjaga suhu kopi hangat maupun dingin selama aktivitas harian Anda.',
    price: 47000,
    availabilityLabel: 'Tersedia · 500ml',
    images: [],
    placeholderIcon: 'cup-soda',
    isNew: true,
    featuredOrder: 2,
    variantsLabel: 'Pilih Kapasitas & Varian',
    variantsHint: 'Standar resmi Calanande',
    variants: [
      { id: 'forest-500', label: 'Forest Green', sublabel: '500ml Stainless' },
      { id: 'ivory-500', label: 'Warm Ivory', sublabel: '500ml Stainless' },
    ],
    specs: [
      { label: 'Kategori', value: 'Drinkware Harian' },
      { label: 'Kapasitas', value: '500 ml' },
      { label: 'Material', value: 'Stainless Steel Food Grade' },
      { label: 'Fungsi', value: 'Menjaga suhu seduhan panas & dingin' },
    ],
  },
  {
    id: 'mug-200ml',
    slug: 'mug-calanande-200ml',
    name: 'Mug Calanande 200ml',
    shortName: 'Mug Calanande 200ml',
    category: 'drinkware',
    categoryMeta: 'Drinkware · 200ml',
    shopMeta: 'List Harga · Drinkware',
    mobileMeta: 'Drinkware · 200ml',
    shortDesc: 'Mug nyaman berkapasitas 200ml untuk ritual harian.',
    detailSummary:
      'Mug ergonomis berkapasitas 200ml yang pas untuk takaran satu cangkir kopi tubruk maupun manual brew V60 di rumah.',
    price: null,
    availabilityLabel: 'Drinkware · 200ml',
    images: [],
    placeholderIcon: 'coffee',
    isNew: false,
    featuredOrder: 3,
    variantsLabel: 'Pilih Varian',
    variantsHint: 'Kapasitas standar 200ml',
    variants: [{ id: 'standard-200', label: 'Standard 200ml', sublabel: 'Nyaman digenggam' }],
    specs: [
      { label: 'Kategori', value: 'Drinkware Harian' },
      { label: 'Kapasitas', value: '200 ml' },
      { label: 'Rekomendasi', value: 'Cocok untuk rasio 12g–15g kopi' },
      { label: 'Status Harga', value: 'Konfirmasi via WhatsApp' },
    ],
  },
  {
    id: 'filter-v60-01',
    slug: 'paper-filter-v60-01',
    name: 'Paper Filter V60 01',
    shortName: 'Paper Filter V60 01',
    category: 'filter',
    categoryMeta: 'Alat Seduh · 1–2 Cangkir',
    shopMeta: 'List Harga · Filter',
    mobileMeta: 'Filter V60 · 1–2 cup',
    shortDesc: 'Kertas filter V60 ukuran 01 untuk 1–2 cangkir pour-over.',
    detailSummary:
      'Kertas filter V60 ukuran 01 yang menghasilkan seduhan bersih tanpa ampas untuk porsi personal 1–2 cangkir pour-over.',
    price: 22500,
    availabilityLabel: 'Ukuran 01 · 1–2 Cangkir',
    images: [],
    placeholderIcon: 'list-filter',
    isNew: true,
    featuredOrder: 4,
    variantsLabel: 'Ukuran Filter',
    variantsHint: 'Untuk dripper V60 size 01',
    variants: [{ id: 'v60-01', label: 'Size 01', sublabel: '1–2 Cangkir' }],
    specs: [
      { label: 'Kategori', value: 'Alat Seduh · Paper Filter' },
      { label: 'Ukuran', value: 'V60 01 (1–2 Cangkir)' },
      { label: 'Kecocokan', value: 'Dripper V60 ukuran 01' },
      { label: 'Karakter Seduhan', value: 'Jernih & bersih' },
    ],
  },
  {
    id: 'filter-v60-02',
    slug: 'paper-filter-v60-02',
    name: 'Paper Filter V60 02',
    shortName: 'Paper Filter V60 02',
    category: 'filter',
    categoryMeta: 'Alat Seduh · 2–4 Cangkir',
    shopMeta: 'List Harga · Filter',
    mobileMeta: 'Filter V60 · 2–4 cup',
    shortDesc: 'Kertas filter V60 ukuran 02 untuk 2–4 cangkir pour-over.',
    detailSummary:
      'Kertas filter V60 ukuran 02 untuk menyeduh kopi bersama keluarga atau rekan kerja dalam porsi 2–4 cangkir.',
    price: 25000,
    availabilityLabel: 'Ukuran 02 · 2–4 Cangkir',
    images: [],
    placeholderIcon: 'list-filter',
    isNew: false,
    featuredOrder: 5,
    variantsLabel: 'Ukuran Filter',
    variantsHint: 'Untuk dripper V60 size 02',
    variants: [{ id: 'v60-02', label: 'Size 02', sublabel: '2–4 Cangkir' }],
    specs: [
      { label: 'Kategori', value: 'Alat Seduh · Paper Filter' },
      { label: 'Ukuran', value: 'V60 02 (2–4 Cangkir)' },
      { label: 'Kecocokan', value: 'Dripper V60 ukuran 02' },
      { label: 'Karakter Seduhan', value: 'Jernih untuk sajian bersama' },
    ],
  },
  {
    id: 'toples-680ml',
    slug: 'toples-calanande-680ml',
    name: 'Toples Calanande 680ml',
    shortName: 'Toples Calanande 680ml',
    category: 'storage',
    categoryMeta: 'Penyimpanan · 680ml',
    shopMeta: 'List Harga · Storage',
    mobileMeta: 'Storage · 680ml',
    shortDesc: 'Toples kedap udara 680ml menjaga kesegaran biji & bubuk kopi.',
    detailSummary:
      'Toples kedap udara berkapasitas 680ml yang dirancang untuk menjaga aroma dan kesegaran bubuk maupun biji kopi di rumah.',
    price: 60000,
    availabilityLabel: 'Storage · 680ml',
    images: [],
    placeholderIcon: 'package',
    isNew: false,
    featuredOrder: 6,
    variantsLabel: 'Kapasitas',
    variantsHint: 'Kedap udara 680ml',
    variants: [{ id: '680ml', label: '680ml Kedap Udara', sublabel: 'Muat ±200g kopi' }],
    specs: [
      { label: 'Kategori', value: 'Storage · Penyimpanan Kopi' },
      { label: 'Kapasitas', value: '680 ml' },
      { label: 'Sistem Tutup', value: 'Kedap Udara (Airtight)' },
      { label: 'Kegunaan', value: 'Menjaga aroma bubuk & biji kopi' },
    ],
  },
];
