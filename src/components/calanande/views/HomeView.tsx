'use client';

import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Coffee,
  MessageCircle,
  Package,
  Search,
  ShieldCheck,
  Sparkles,
  Tag,
} from 'lucide-react';
import { Fragment, useEffect, useState } from 'react';

import { CALANANDE_CONFIG, SOCIAL_FEED } from '@/config/calanande';
import { Link, useRouter } from '@/i18n/navigation';
import { cn } from '@/lib/cn';
import { useStorefrontStore } from '@/stores';
import type { ProductVO } from '@/types/value-objects';

import { InstagramIcon, TikTokIcon, WhatsAppIcon } from '../BrandIcons';
import { ChannelChips } from '../ChannelChips';
import { ProductCard } from '../ProductCard';
import { ProductVisual } from '../ProductVisual';

export function HomeView({ products }: { products: readonly ProductVO[] }) {
  const router = useRouter();
  const openGeneralWhatsApp = useStorefrontStore((s) => s.openGeneralWhatsApp);

  const [heroTab, setHeroTab] = useState<'semua' | 'kopi' | 'baru'>('semua');
  const [slideIndex, setSlideIndex] = useState(0);
  const [carouselPaused, setCarouselPaused] = useState(false);
  const [mobileQuery, setMobileQuery] = useState('');

  useEffect(() => {
    if (carouselPaused) return;
    const id = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % 3);
    }, 6500);
    return () => window.clearInterval(id);
  }, [carouselPaused]);

  const kopiSeduhCount = products.filter(
    (p) => p.category === 'kopi' || p.category === 'filter' || p.category === 'storage',
  ).length;
  const baruCount = products.filter((p) => p.isNew).length;

  const filteredHomeProducts = products.filter((p) => {
    if (heroTab === 'kopi') {
      return p.category === 'kopi' || p.category === 'filter' || p.category === 'storage';
    }
    if (heroTab === 'baru') return p.isNew;
    return true;
  });

  const handleHeroTabClick = (tab: 'semua' | 'kopi' | 'baru', scrollToCollection = false) => {
    setHeroTab(tab);
    if (scrollToCollection) {
      const el = document.getElementById('koleksi');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const nextSlide = () => setSlideIndex((prev) => (prev + 1) % 3);
  const prevSlide = () => setSlideIndex((prev) => (prev + 2) % 3);

  const handleMobileSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = mobileQuery.trim();
    router.push(q ? `/shop?q=${encodeURIComponent(q)}` : '/shop');
  };

  const features = [
    {
      icon: <Tag size={22} />,
      title: 'Harga Terjangkau',
      desc: 'Sesuai daftar harga resmi tanpa biaya tersembunyi.',
    },
    {
      icon: <Sparkles size={22} />,
      title: '100% Biji Pilihan',
      desc: 'Diproses higienis berkarakter Smooth, Balanced, Rich.',
    },
    {
      icon: <ShieldCheck size={22} />,
      title: 'Halal Resmi',
      desc: `Tersertifikasi Halal Indonesia ${CALANANDE_CONFIG.halalId}.`,
    },
    {
      icon: <Coffee size={22} />,
      title: 'Mudah Diseduh',
      desc: 'Praktis untuk pemula maupun manual brew V60.',
    },
    {
      icon: <MessageCircle size={22} />,
      title: 'Pesan Cepat',
      desc: 'Order langsung via WhatsApp, IG, dan TikTok.',
    },
  ];

  const categories = [
    {
      title: 'Kopi Bubuk\nSingle Origin',
      sub: '100% Robusta 200g · Halal Resmi',
      cat: 'kopi',
      image: '/assets/images/8caceca8470e00d062098cc6.jpg',
    },
    {
      title: 'Tumbler & Mug\nHarian',
      sub: 'Tumbler 500ml (Rp 47.000) & Mug 200ml',
      cat: 'drinkware',
      icon: 'cup-soda' as const,
    },
    {
      title: 'Paper Filter\nV60 01 & 02',
      sub: 'Rp 22.500 – Rp 25.000 · Seduhan Jernih',
      cat: 'filter',
      icon: 'list-filter' as const,
    },
    {
      title: 'Toples Kopi\nCalanande 680ml',
      sub: 'Rp 60.000 · Menjaga Aroma Kopi',
      cat: 'storage',
      icon: 'package' as const,
    },
  ];

  const robustaProduct = products[0];

  return (
    <main>
      {/* ==================== DESKTOP VIEW (>=1024px) ==================== */}
      <div className="hidden lg:block">
        <section className="bg-background pt-6 pb-9">
          <div className="container-page">
            <div
              className="mb-4 flex items-center gap-2"
              role="tablist"
              aria-label="Filter Koleksi"
            >
              <button
                type="button"
                role="tab"
                aria-selected={heroTab === 'semua'}
                onClick={() => handleHeroTabClick('semua', true)}
                className={cn(
                  'h-[37px] rounded-full border px-4.5 text-[13px] transition-colors',
                  heroTab === 'semua'
                    ? 'bg-primary border-primary text-primary-foreground font-semibold'
                    : 'border-border bg-card text-foreground hover:border-primary font-medium',
                )}
              >
                Semua ({products.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={heroTab === 'kopi'}
                onClick={() => handleHeroTabClick('kopi', true)}
                className={cn(
                  'h-[37px] rounded-full border px-4.5 text-[13px] transition-colors',
                  heroTab === 'kopi'
                    ? 'bg-primary border-primary text-primary-foreground font-semibold'
                    : 'border-border bg-card text-foreground hover:border-primary font-medium',
                )}
              >
                Kopi &amp; Seduh ({kopiSeduhCount})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={heroTab === 'baru'}
                onClick={() => handleHeroTabClick('baru', true)}
                className={cn(
                  'h-[37px] rounded-full border px-4.5 text-[13px] transition-colors',
                  heroTab === 'baru'
                    ? 'bg-primary border-primary text-primary-foreground font-semibold'
                    : 'border-border bg-card text-foreground hover:border-primary font-medium',
                )}
              >
                Produk Baru ({baruCount})
              </button>
            </div>

            <div
              className={cn(
                'border-border relative h-[480px] w-full overflow-hidden rounded-[20px] border shadow-lg',
                slideIndex !== 0 ? 'bg-primary' : 'bg-gold-warm',
              )}
              onMouseEnter={() => setCarouselPaused(true)}
              onMouseLeave={() => setCarouselPaused(false)}
            >
              {slideIndex === 0 && (
                <>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/images/fef4a1cb52a809ff39d6a412.jpg"
                    alt="Calanande Coffee Deals Studio Stage"
                    className="absolute inset-0 size-full object-cover object-[center_45%]"
                  />
                  <div className="relative z-10 mt-[74px] ml-[68px] h-[332px] w-[576px]">
                    <div className="bg-primary border-background absolute top-[122px] left-[12px] flex h-[192px] w-[256px] items-end justify-center rounded-3xl border-4 pb-[18px] shadow-xl">
                      <span className="text-primary-foreground text-lg font-extrabold tracking-[0.06em]">
                        COFFEE DEALS
                      </span>
                    </div>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/assets/svg/d8f64e94901dceaeb537637d.svg"
                      alt="Seduh Seru"
                      className="pointer-events-none absolute top-[14px] -left-2 h-[225px] w-[300px]"
                    />
                    <div className="bg-primary border-gold absolute top-[82px] left-[274px] flex h-[50px] w-[236px] items-center justify-center rounded-[14px] border-2 shadow-md">
                      <span className="text-primary-foreground text-[22px] font-extrabold tracking-[0.04em]">
                        MULAI DARI
                      </span>
                    </div>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/assets/svg/5528afcbb3aac1280541ab66.svg"
                      alt="22.5 Rb"
                      className="pointer-events-none absolute top-[138px] left-[264px] h-[122px] w-[284px]"
                    />
                    <Link
                      href="/shop"
                      className="calanande-promo-cta border-primary text-foreground absolute top-[264px] left-[274px] inline-flex h-[44px] w-[236px] items-center justify-center rounded-full border-2 text-[15px] font-extrabold tracking-[0.03em] shadow-md transition-transform hover:-translate-y-0.5 hover:brightness-105"
                    >
                      BELI SEKARANG
                    </Link>
                  </div>
                </>
              )}

              {slideIndex === 1 && (
                <>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/images/8caceca8470e00d062098cc6.jpg"
                    alt="Calanande 100% Robusta"
                    className="absolute inset-y-0 right-0 h-full w-[480px] object-cover object-center"
                  />
                  <div className="calanande-hero-seam absolute inset-y-0 right-[260px] z-[1] w-[240px]" />
                  <div className="text-primary-foreground relative z-10 flex h-full max-w-[580px] flex-col justify-center px-[76px] py-14">
                    <div className="bg-background/15 border-background/25 mb-4 inline-flex w-fit items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold">
                      <ShieldCheck size={14} />
                      <span>Halal Indonesia {CALANANDE_CONFIG.halalId}</span>
                    </div>
                    <h1 className="font-display mb-3 text-[46px] leading-[1.1] font-medium">
                      Calanande 100% Robusta (200g)
                    </h1>
                    <p className="text-footer-light mb-6 text-[15px] leading-relaxed">
                      Biji kopi pilihan Indonesia berkarakter Smooth, Balanced, dan Rich Aroma
                      dengan pilihan Light, Medium, hingga Dark Roast.
                    </p>
                    <div>
                      <Link
                        href="/product/calanande-100-robusta-200g"
                        className="bg-background text-primary hover:bg-surface inline-flex h-11 items-center gap-2 rounded-full px-5.5 text-sm font-semibold transition-colors"
                      >
                        <span>Lihat Detail Produk</span>
                        <ArrowRight size={16} />
                      </Link>
                    </div>
                  </div>
                </>
              )}

              {slideIndex === 2 && (
                <>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/images/0edb9394fb2096e901fe974f.jpg"
                    alt="Ritual Seduh Rumahan"
                    className="absolute inset-0 size-full object-cover object-[center_35%]"
                  />
                  <div className="calanande-hero-grad absolute inset-0" />
                  <div className="text-primary-foreground relative z-10 flex h-full max-w-[580px] flex-col justify-center px-[76px] py-14">
                    <div className="bg-background/15 border-background/25 mb-4 inline-flex w-fit items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold">
                      <Package size={14} />
                      <span>Urban Sanctuary di Rumah</span>
                    </div>
                    <h1 className="font-display mb-3 text-[46px] leading-[1.1] font-medium">
                      Perlengkapan Seduh &amp; Penyimpanan
                    </h1>
                    <p className="text-footer-light mb-6 text-[15px] leading-relaxed">
                      Lengkapi ritual seduh Anda dengan Paper Filter V60 (mulai Rp 22.500), Tumbler
                      500ml (Rp 47.000), dan Toples Kedap Udara 680ml (Rp 60.000).
                    </p>
                    <div>
                      <Link
                        href="/shop"
                        className="bg-background text-primary hover:bg-surface inline-flex h-11 items-center gap-2 rounded-full px-5.5 text-sm font-semibold transition-colors"
                      >
                        <span>Eksplor Katalog</span>
                        <ArrowRight size={16} />
                      </Link>
                    </div>
                  </div>
                </>
              )}

              <button
                type="button"
                onClick={prevSlide}
                aria-label="Slide sebelumnya"
                className="bg-card/95 border-border text-foreground hover:bg-card absolute top-1/2 left-4 z-20 inline-flex size-9 -translate-y-1/2 items-center justify-center rounded-full border shadow-md transition-transform hover:scale-105"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Slide berikutnya"
                className="bg-card/95 border-border text-foreground hover:bg-card absolute top-1/2 right-4 z-20 inline-flex size-9 -translate-y-1/2 items-center justify-center rounded-full border shadow-md transition-transform hover:scale-105"
              >
                <ChevronRight size={18} />
              </button>

              <div
                className="bg-primary/50 absolute right-6.5 bottom-4.5 z-20 flex h-4.5 items-center gap-1.5 rounded-full px-2.5 backdrop-blur-sm"
                role="tablist"
                aria-label="Pilih slide promo"
              >
                {[0, 1, 2].map((idx) => (
                  <button
                    key={idx}
                    type="button"
                    role="tab"
                    aria-label={`Slide ${idx + 1}`}
                    aria-selected={slideIndex === idx}
                    onClick={() => setSlideIndex(idx)}
                    className={cn(
                      'h-1.5 rounded-full border-none p-0 transition-all',
                      slideIndex === idx ? 'bg-background w-4.5' : 'bg-background/45 w-1.5',
                    )}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* BrandIntro 5 Features */}
        <section className="bg-background pt-9 pb-14">
          <div className="container-page">
            <h2 className="font-display text-foreground mb-8 text-[38px] leading-[1.15]">
              Keunggulan kopi yang terasa otentik
              <br />
              di setiap seduhan.
            </h2>
            <div className="grid grid-cols-5 gap-5">
              {features.map((f) => (
                <div
                  key={f.title}
                  className="bg-surface flex flex-col items-center gap-2.5 rounded-xl px-4 py-5.5 text-center"
                >
                  <div className="bg-card border-border text-primary flex size-12 items-center justify-center rounded-full border">
                    {f.icon}
                  </div>
                  <h3 className="text-foreground m-0 text-sm font-bold">{f.title}</h3>
                  <p className="text-foreground-muted m-0 text-xs leading-snug">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FeaturedProducts */}
        <section className="bg-surface py-16" id="koleksi">
          <div className="container-page">
            <div className="mb-7 flex items-end justify-between gap-5">
              <div>
                <h2 className="font-display text-foreground mb-3.5 text-[38px] leading-[1.15]">
                  Temukan koleksi kopi &amp; alat seduh
                  <br />
                  untuk setiap momen.
                </h2>
                <div
                  className="flex flex-wrap items-center gap-2"
                  role="tablist"
                  aria-label="Filter produk koleksi"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={heroTab === 'semua'}
                    onClick={() => setHeroTab('semua')}
                    className={cn(
                      'h-[37px] rounded-full border px-4.5 text-[13px] transition-colors',
                      heroTab === 'semua'
                        ? 'bg-primary border-primary text-primary-foreground font-semibold'
                        : 'border-border bg-card text-foreground hover:border-primary font-medium',
                    )}
                  >
                    Semua ({products.length})
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={heroTab === 'kopi'}
                    onClick={() => setHeroTab('kopi')}
                    className={cn(
                      'h-[37px] rounded-full border px-4.5 text-[13px] transition-colors',
                      heroTab === 'kopi'
                        ? 'bg-primary border-primary text-primary-foreground font-semibold'
                        : 'border-border bg-card text-foreground hover:border-primary font-medium',
                    )}
                  >
                    Kopi &amp; Seduh ({kopiSeduhCount})
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={heroTab === 'baru'}
                    onClick={() => setHeroTab('baru')}
                    className={cn(
                      'h-[37px] rounded-full border px-4.5 text-[13px] transition-colors',
                      heroTab === 'baru'
                        ? 'bg-primary border-primary text-primary-foreground font-semibold'
                        : 'border-border bg-card text-foreground hover:border-primary font-medium',
                    )}
                  >
                    Produk Baru ({baruCount})
                  </button>
                </div>
              </div>
              <Link
                href="/shop"
                className="bg-card border-border text-primary hover:border-primary hover:bg-background inline-flex h-[38px] items-center gap-2 rounded-lg border px-4.5 text-[12.5px] font-semibold whitespace-nowrap transition-colors"
              >
                <span>Lihat Semua Koleksi</span>
                <ArrowRight size={14} />
              </Link>
            </div>

            {robustaProduct && (
              <div className="bg-card border-border mb-7 flex items-center justify-between gap-6 rounded-2xl border px-6 py-5 shadow-xs">
                <div>
                  <h3 className="text-foreground mb-1.5 text-lg font-bold">
                    {robustaProduct.name}
                  </h3>
                  <p className="text-foreground-muted m-0 max-w-[520px] text-[13px] leading-relaxed">
                    Satu produk kemasan resmi dilihat dari 3 sisi: tampilan utama, sisi panduan V60,
                    dan sisi 4 keunggulan mutu. Halal {CALANANDE_CONFIG.halalId}.
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-3">
                  {robustaProduct.images.map((img, i) => (
                    <Link
                      key={img.url}
                      href={`/product/${robustaProduct.slug}?angle=${i}`}
                      title={img.angleLabel || `Sudut ${i + 1}`}
                      className={cn(
                        'border-border hover:border-primary flex h-[120px] items-center justify-center overflow-hidden rounded-lg border p-1.5 transition-all hover:-translate-y-0.5',
                        i === 0 ? 'bg-gold-warm w-[120px]' : 'calanande-gusset-bg w-[100px]',
                      )}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={img.url} alt={img.alt} className="size-full object-contain" />
                    </Link>
                  ))}
                </div>
              </div>
            )}

            <div className="grid grid-cols-3 gap-6">
              {filteredHomeProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  variant="home-full-cta"
                  metaText={product.categoryMeta}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Category 2x2 Grid */}
        <section className="bg-background py-16">
          <div className="container-page">
            <h2 className="font-display text-foreground mb-8 text-[38px] leading-[1.15]">
              Koleksi kategori sesuai kebutuhan seduh.
            </h2>
            <div className="grid grid-cols-2 gap-6">
              {categories.map((cat) => (
                <Link
                  key={cat.cat}
                  href={`/shop?cat=${cat.cat}`}
                  className="calanande-cat-card text-primary-foreground group flex min-h-[224px] items-center justify-between gap-5 rounded-2xl px-8 py-7 transition-all hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div>
                    <h3 className="font-display mb-2 text-[28px] leading-[1.16] font-medium">
                      {cat.title.split('\n').map((line, idx) => (
                        <Fragment key={idx}>
                          {line}
                          {idx === 0 && <br />}
                        </Fragment>
                      ))}
                    </h3>
                    <p className="text-footer-light mb-4.5 text-[13px]">{cat.sub}</p>
                    <span className="border-background/40 text-primary-foreground group-hover:bg-background group-hover:text-primary inline-flex h-8.5 items-center justify-center rounded-full border px-4.5 text-[12.5px] font-semibold transition-colors">
                      Lihat Produk
                    </span>
                  </div>
                  {cat.image ? (
                    <div className="bg-background size-40 shrink-0 overflow-hidden rounded-xl">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={cat.image} alt={cat.title} className="size-full object-cover" />
                    </div>
                  ) : (
                    <div className="bg-background/10 border-background/15 text-footer-light flex size-40 shrink-0 flex-col items-center justify-center gap-2 rounded-xl border p-2.5">
                      <ProductVisual type={cat.icon} size="md" theme="dark" />
                    </div>
                  )}
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Social Feed 4x2 */}
        <section className="bg-surface py-16">
          <div className="container-page">
            <div className="mb-6 flex items-center gap-3.5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={CALANANDE_CONFIG.logoUrl}
                alt="Avatar Calanande"
                className="border-border size-[52px] rounded-full border object-cover"
              />
              <div>
                <p className="text-foreground mb-0.5 text-base font-bold">
                  @{CALANANDE_CONFIG.channels.instagramHandle} &nbsp;·&nbsp; @
                  {CALANANDE_CONFIG.channels.tiktokHandle}
                </p>
                <p className="text-foreground-muted m-0 text-[13px]">
                  Dari biji ke cangkir, penuh cerita · Edukasi kopi • Tips seduh · Bisnis{' '}
                  {CALANANDE_CONFIG.channels.businessHandle}
                </p>
              </div>
            </div>

            <div className="mb-7 grid grid-cols-4 gap-4">
              {SOCIAL_FEED.map((item) => {
                if (item.mode === 'light-stage') {
                  return (
                    <Link
                      key={item.id}
                      href={item.href}
                      className="bg-surface-raised border-border relative flex aspect-square flex-col justify-between overflow-hidden rounded-xl border p-3.5 transition-all hover:-translate-y-0.5 hover:shadow-md"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.image}
                        alt={item.title}
                        className="mx-auto mt-1.5 h-[72%] w-[72%] object-contain"
                      />
                      <div className="relative z-10">
                        <div className="text-gold-meta mb-0.5 text-[10.5px] font-bold">
                          {item.tag}
                        </div>
                        <div className="text-foreground text-sm font-bold">{item.title}</div>
                      </div>
                    </Link>
                  );
                }

                const content = (
                  <>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.image}
                      alt={item.title}
                      className="absolute inset-0 size-full object-cover"
                      onError={(e) => {
                        e.currentTarget.src = item.fallback;
                      }}
                    />
                    <div className="calanande-feed-grad absolute inset-0" />
                    {item.mode === 'dark-gold' ? (
                      <>
                        <div />
                        <div className="relative z-10">
                          <div className="text-gold-bright-bot mb-0.5 text-[10.5px] font-bold">
                            {item.tag}
                          </div>
                          <div className="text-primary-foreground text-sm font-bold">
                            {item.title}
                          </div>
                        </div>
                      </>
                    ) : (
                      <>
                        <span className="bg-foreground/70 text-primary-foreground relative z-10 w-fit rounded-full px-2.5 py-1 text-[10.5px] font-semibold">
                          {item.tag}
                        </span>
                        <div className="text-primary-foreground relative z-10 text-sm font-bold">
                          {item.title}
                        </div>
                      </>
                    )}
                  </>
                );

                return item.isInternal ? (
                  <Link
                    key={item.id}
                    href={item.href}
                    className="border-border relative flex aspect-square flex-col justify-between overflow-hidden rounded-xl border p-3.5 transition-all hover:-translate-y-0.5 hover:shadow-md"
                  >
                    {content}
                  </Link>
                ) : (
                  <a
                    key={item.id}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border-border relative flex aspect-square flex-col justify-between overflow-hidden rounded-xl border p-3.5 transition-all hover:-translate-y-0.5 hover:shadow-md"
                  >
                    {content}
                  </a>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href={CALANANDE_CONFIG.channels.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-card border-border text-foreground inline-flex h-[38px] items-center gap-2 rounded-full border px-4.5 text-[13px] font-semibold"
              >
                <InstagramIcon size={15} />
                <span>Follow @{CALANANDE_CONFIG.channels.instagramHandle}</span>
              </a>
              <a
                href={CALANANDE_CONFIG.channels.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-foreground text-background inline-flex h-[38px] items-center gap-2 rounded-full px-4.5 text-[13px] font-semibold"
              >
                <TikTokIcon size={15} />
                <span>Ikuti @{CALANANDE_CONFIG.channels.tiktokHandle}</span>
              </a>
              <button
                type="button"
                onClick={() => openGeneralWhatsApp()}
                className="bg-primary text-primary-foreground inline-flex h-[38px] items-center gap-2 rounded-full border-none px-4.5 text-[13px] font-semibold"
              >
                <WhatsAppIcon size={15} />
                <span>Order via WhatsApp</span>
              </button>
            </div>
          </div>
        </section>
      </div>

      {/* ==================== TABLET VIEW (640px - 1023px) ==================== */}
      <div className="hidden sm:block lg:hidden">
        <section className="bg-primary relative flex min-h-[360px] items-center overflow-hidden">
          <div className="bg-gold-warm absolute inset-y-0 right-0 flex w-[55%] justify-end">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/images/8caceca8470e00d062098cc6.jpg"
              alt="Calanande 100% Robusta"
              className="h-full w-[360px] object-cover"
            />
            <div className="calanande-hero-seam absolute inset-y-0 left-0 w-[240px]" />
          </div>
          <div className="text-primary-foreground relative z-10 max-w-[480px] p-10">
            <h1 className="font-display mb-3.5 text-[40px] leading-[1.08] font-medium">
              Dari biji ke cangkir,
              <br />
              penuh cerita.
            </h1>
            <p className="text-footer-light mb-5 text-[13px] leading-normal">
              Kopi 100% Robusta (200g) &amp; perlengkapan seduh rumahan berstandar Halal{' '}
              {CALANANDE_CONFIG.halalId}.
            </p>
            <ChannelChips variant="dark" />
          </div>
        </section>

        <section className="bg-surface px-8 py-12 pb-14">
          <div className="mb-6 flex items-end justify-between gap-4">
            <h2 className="font-display m-0 text-[34px]">Koleksi kopi &amp; alat seduh.</h2>
            <Link
              href="/shop"
              className="bg-card border-border text-primary inline-flex h-[38px] items-center gap-2 rounded-lg border px-4.5 text-[12.5px] font-semibold whitespace-nowrap"
            >
              <span>Lihat Semua</span>
              <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                variant="inline-cart"
                metaText={product.mobileMeta}
              />
            ))}
          </div>
        </section>
      </div>

      {/* ==================== MOBILE VIEW (<=639px) ==================== */}
      <div className="sm:hidden">
        <section className="bg-background px-4 pt-3.5 pb-6">
          <form
            onSubmit={handleMobileSearchSubmit}
            className="border-border bg-card mb-3.5 flex h-[38px] items-center gap-2 rounded-full border px-3.5"
          >
            <Search size={14} className="text-foreground-muted" />
            <input
              type="text"
              value={mobileQuery}
              onChange={(e) => setMobileQuery(e.target.value)}
              placeholder="Cari kopi 200g, tumbler, V60..."
              aria-label="Cari produk"
              className="text-foreground w-full border-none bg-transparent text-[12.5px] outline-none"
            />
          </form>

          <div className="bg-primary text-primary-foreground relative overflow-hidden rounded-[20px] px-5 py-6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/images/8caceca8470e00d062098cc6.jpg"
              alt=""
              className="absolute inset-0 size-full object-cover opacity-20"
            />
            <div className="relative z-10">
              <h1 className="font-display mb-2.5 text-[34px] leading-[1.08] font-medium">
                Dari biji ke cangkir, penuh cerita.
              </h1>
              <p className="text-footer-light mb-4 text-[13px] leading-normal">
                100% Robusta (200g) &amp; perlengkapan seduh rumahan berstandar Halal{' '}
                {CALANANDE_CONFIG.halalId}.
              </p>
              <Link
                href="/product/calanande-100-robusta-200g"
                className="bg-background mb-4 block aspect-square overflow-hidden rounded-[14px]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/assets/images/8caceca8470e00d062098cc6.jpg"
                  alt="Calanande 100% Robusta 200g"
                  className="size-full object-cover"
                />
              </Link>
              <button
                type="button"
                onClick={() => openGeneralWhatsApp()}
                className="bg-background text-primary mb-3.5 inline-flex h-[41px] w-full items-center justify-center gap-2 rounded-full border-none text-[13px] font-bold"
              >
                <WhatsAppIcon size={15} />
                <span>Pesan Sekarang via WhatsApp</span>
              </button>
              <ChannelChips variant="glass" />
            </div>
          </div>
        </section>

        <section className="bg-surface px-5 py-9">
          <h2 className="font-display mb-2.5 text-[28px] leading-[1.14]">
            Keunggulan kopi yang terasa otentik.
          </h2>
          <p className="text-foreground-muted m-0 text-[13.5px] leading-relaxed">
            Harga transparan, Halal {CALANANDE_CONFIG.halalId}, 100% biji kopi pilihan, mudah
            diseduh pemula, &amp; order cepat via WhatsApp.
          </p>
        </section>

        <section className="bg-background px-4 py-9">
          <h2 className="font-display mb-4.5 text-[28px]">Koleksi kopi &amp; alat seduh.</h2>
          <div className="flex flex-col gap-4">
            {products.slice(0, 3).map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                variant="inline-cart"
                metaText={product.mobileMeta}
              />
            ))}
          </div>
          <Link
            href="/shop"
            className="bg-surface border-border text-primary mt-4 flex h-[38px] items-center justify-center rounded-full border text-xs font-semibold"
          >
            + Lihat Semua {products.length} Produk &amp; Alat Seduh
          </Link>
        </section>

        <section className="bg-surface px-5 py-9">
          <h2 className="font-display mb-4 text-[26px] leading-[1.15]">
            Feed &amp; tips @{CALANANDE_CONFIG.channels.tiktokHandle}
          </h2>
          <div className="text-foreground-muted flex flex-col gap-3 text-[13.5px] leading-normal">
            <div>
              <strong className="text-foreground">01 · Quality in Every Grind</strong> (13.4K views)
              — sesuaikan gilingan V60 &amp; tubruk.
            </div>
            <div>
              <strong className="text-foreground">02 · Beda Roast Level</strong> Light, Medium, Dark
              (@{CALANANDE_CONFIG.channels.instagramHandle}).
            </div>
            <div>
              <strong className="text-foreground">03 · Simpan bubuk kopi</strong> di Toples 680ml
              (Rp 60.000) agar tetap segar.
            </div>
          </div>
        </section>

        <section className="bg-primary text-primary-foreground px-5 py-10">
          <h2 className="font-display mb-2.5 text-[32px] leading-[1.12]">
            Order Mudah via WhatsApp
          </h2>
          <p className="text-footer-light mb-5 text-[13px] leading-normal">
            Ikuti @{CALANANDE_CONFIG.channels.instagramHandle} (IG) &amp; @
            {CALANANDE_CONFIG.channels.tiktokHandle} (TikTok) · B2B{' '}
            {CALANANDE_CONFIG.channels.businessHandle}.
          </p>
          <button
            type="button"
            onClick={() => openGeneralWhatsApp()}
            className="bg-background text-primary mb-4.5 inline-flex h-[50px] w-full items-center justify-center gap-2 rounded-full border-none text-sm font-bold"
          >
            <span>Pesan via WhatsApp</span>
            <WhatsAppIcon size={16} />
          </button>
          <ChannelChips variant="light" />
        </section>
      </div>
    </main>
  );
}
HomeView.displayName = 'HomeView';
