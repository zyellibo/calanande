import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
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
import { PRODUCTS, SOCIAL_FEED } from '../data/products';
import { SITE_CONFIG } from '../data/siteConfig';
import { useStore } from '../context/useStore';
import { ChannelChips } from '../components/ChannelChips';
import { InstagramIcon, TikTokIcon, WhatsAppIcon } from '../components/Icons';
import { ProductCard } from '../components/ProductCard';
import { ProductVisual } from '../components/ProductVisual';
import './HomePage.css';

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const { openGeneralWhatsApp } = useStore();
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

  const kopiSeduhCount = PRODUCTS.filter(
    (p) => p.category === 'kopi' || p.category === 'filter' || p.category === 'storage'
  ).length;
  const baruCount = PRODUCTS.filter((p) => Boolean(p.isNew)).length;

  const filteredHomeProducts = PRODUCTS.filter((p) => {
    if (heroTab === 'kopi') {
      return p.category === 'kopi' || p.category === 'filter' || p.category === 'storage';
    }
    if (heroTab === 'baru') return Boolean(p.isNew);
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
    navigate(q ? `/shop?q=${encodeURIComponent(q)}` : '/shop');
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
      desc: `Tersertifikasi Halal Indonesia ${SITE_CONFIG.halalId}.`,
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
      badgeLabel: 'Drinkware',
    },
    {
      title: 'Paper Filter\nV60 01 & 02',
      sub: 'Rp 22.500 – Rp 25.000 · Seduhan Jernih',
      cat: 'filter',
      icon: 'list-filter' as const,
      badgeLabel: 'Alat Seduh',
    },
    {
      title: 'Toples Kopi\nCalanande 680ml',
      sub: 'Rp 60.000 · Menjaga Aroma Kopi',
      cat: 'storage',
      icon: 'package' as const,
      badgeLabel: 'Storage',
    },
  ];

  const robustaProduct = PRODUCTS[0];

  return (
    <div>
      {/* ==================== DESKTOP VIEW (>=1024px) ==================== */}
      <div className="only-desktop">
        <section className="home-hero-desktop">
          <div className="container">
            <div className="hero-tabs" role="tablist" aria-label="Filter Koleksi">
              <button
                type="button"
                role="tab"
                aria-selected={heroTab === 'semua'}
                className={`hero-tab ${heroTab === 'semua' ? 'hero-tab--active' : ''}`}
                onClick={() => handleHeroTabClick('semua', true)}
              >
                Semua ({PRODUCTS.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={heroTab === 'kopi'}
                className={`hero-tab ${heroTab === 'kopi' ? 'hero-tab--active' : ''}`}
                onClick={() => handleHeroTabClick('kopi', true)}
              >
                Kopi &amp; Seduh ({kopiSeduhCount})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={heroTab === 'baru'}
                className={`hero-tab ${heroTab === 'baru' ? 'hero-tab--active' : ''}`}
                onClick={() => handleHeroTabClick('baru', true)}
              >
                Produk Baru ({baruCount})
              </button>
            </div>

            <div
              className={`hero-banner ${slideIndex !== 0 ? 'hero-banner--dark' : ''}`}
              onMouseEnter={() => setCarouselPaused(true)}
              onMouseLeave={() => setCarouselPaused(false)}
            >
              {slideIndex === 0 && (
                <>
                  <img
                    src="/assets/images/fef4a1cb52a809ff39d6a412.jpg"
                    alt="Calanande Coffee Deals Studio Stage"
                    className="hero-banner__bg"
                  />
                  <div className="promo-lockup">
                    <div className="promo-badge-card">
                      <span className="promo-badge-subtitle">COFFEE DEALS</span>
                    </div>
                    <img
                      src="/assets/svg/d8f64e94901dceaeb537637d.svg"
                      alt="Seduh Seru"
                      className="promo-title-svg"
                    />
                    <div className="offer-top-bar">
                      <span>MULAI DARI</span>
                    </div>
                    <img
                      src="/assets/svg/5528afcbb3aac1280541ab66.svg"
                      alt="22.5 Rb"
                      className="offer-price-svg"
                    />
                    <Link to="/shop" className="promo-primary-cta">
                      BELI SEKARANG
                    </Link>
                  </div>
                </>
              )}

              {slideIndex === 1 && (
                <>
                  <img
                    src="/assets/images/8caceca8470e00d062098cc6.jpg"
                    alt="Calanande 100% Robusta"
                    className="hero-banner__bg hero-banner__bg--slide2"
                  />
                  <div className="hero-banner__seam" />
                  <div className="hero-slide-content">
                    <div className="hero-slide-kicker">
                      <ShieldCheck size={14} />
                      <span>Halal Indonesia {SITE_CONFIG.halalId}</span>
                    </div>
                    <h1 className="hero-slide-title">Calanande 100% Robusta (200g)</h1>
                    <p className="hero-slide-desc">
                      Biji kopi pilihan Indonesia berkarakter Smooth, Balanced, dan Rich Aroma
                      dengan pilihan Light, Medium, hingga Dark Roast.
                    </p>
                    <div style={{ display: 'flex', gap: 12 }}>
                      <Link
                        to="/product/calanande-100-robusta-200g"
                        className="btn-forest"
                        style={{
                          height: 44,
                          padding: '0 22px',
                          backgroundColor: '#f9f6f0',
                          color: '#163022',
                          borderColor: '#f9f6f0',
                        }}
                      >
                        Lihat Detail Produk
                        <ArrowRight size={16} />
                      </Link>
                    </div>
                  </div>
                </>
              )}

              {slideIndex === 2 && (
                <>
                  <img
                    src="/assets/images/0edb9394fb2096e901fe974f.jpg"
                    alt="Ritual Seduh Rumahan"
                    className="hero-banner__bg"
                    style={{ objectPosition: 'center 35%' }}
                  />
                  <div className="hero-banner__overlay-grad" />
                  <div className="hero-slide-content">
                    <div className="hero-slide-kicker">
                      <Package size={14} />
                      <span>Urban Sanctuary di Rumah</span>
                    </div>
                    <h1 className="hero-slide-title">Perlengkapan Seduh &amp; Penyimpanan</h1>
                    <p className="hero-slide-desc">
                      Lengkapi ritual seduh Anda dengan Paper Filter V60 (mulai Rp 22.500), Tumbler
                      500ml (Rp 47.000), dan Toples Kedap Udara 680ml (Rp 60.000).
                    </p>
                    <div>
                      <Link
                        to="/shop"
                        className="btn-forest"
                        style={{
                          height: 44,
                          padding: '0 22px',
                          backgroundColor: '#f9f6f0',
                          color: '#163022',
                          borderColor: '#f9f6f0',
                        }}
                      >
                        Eksplor Katalog
                        <ArrowRight size={16} />
                      </Link>
                    </div>
                  </div>
                </>
              )}

              <button
                type="button"
                className="carousel-arrow carousel-arrow--prev"
                onClick={prevSlide}
                aria-label="Slide sebelumnya"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                className="carousel-arrow carousel-arrow--next"
                onClick={nextSlide}
                aria-label="Slide berikutnya"
              >
                <ChevronRight size={18} />
              </button>

              <div className="carousel-dots" role="tablist" aria-label="Pilih slide promo">
                {[0, 1, 2].map((idx) => (
                  <button
                    key={idx}
                    type="button"
                    aria-label={`Slide ${idx + 1}`}
                    aria-selected={slideIndex === idx}
                    className={`carousel-dot ${slideIndex === idx ? 'carousel-dot--active' : ''}`}
                    onClick={() => setSlideIndex(idx)}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* BrandIntro 5 Features */}
        <section className="home-features">
          <div className="container">
            <h2 className="home-section-heading">
              Keunggulan kopi yang terasa otentik
              <br />
              di setiap seduhan.
            </h2>
            <div className="features-5-grid">
              {features.map((f) => (
                <div key={f.title} className="feature-card">
                  <div className="feature-card__icon">{f.icon}</div>
                  <h3 className="feature-card__title">{f.title}</h3>
                  <p className="feature-card__desc">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FeaturedProducts */}
        <section className="home-collection" id="koleksi">
          <div className="container">
            <div className="collection-header">
              <div>
                <h2 className="home-section-heading">
                  Temukan koleksi kopi &amp; alat seduh
                  <br />
                  untuk setiap momen.
                </h2>
                <div className="collection-filter-row" role="tablist" aria-label="Filter produk koleksi">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={heroTab === 'semua'}
                    className={`hero-tab ${heroTab === 'semua' ? 'hero-tab--active' : ''}`}
                    onClick={() => setHeroTab('semua')}
                  >
                    Semua ({PRODUCTS.length})
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={heroTab === 'kopi'}
                    className={`hero-tab ${heroTab === 'kopi' ? 'hero-tab--active' : ''}`}
                    onClick={() => setHeroTab('kopi')}
                  >
                    Kopi &amp; Seduh ({kopiSeduhCount})
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={heroTab === 'baru'}
                    className={`hero-tab ${heroTab === 'baru' ? 'hero-tab--active' : ''}`}
                    onClick={() => setHeroTab('baru')}
                  >
                    Produk Baru ({baruCount})
                  </button>
                </div>
              </div>
              <Link to="/shop" className="more-collections-btn">
                <span>Lihat Semua Koleksi</span>
                <ArrowRight size={14} />
              </Link>
            </div>

            {/* Single Product 3-Angle Strip */}
            <div className="strip-3-angle">
              <div>
                <h3 className="strip-3-angle__title">{robustaProduct.name}</h3>
                <p className="strip-3-angle__sub">
                  Satu produk kemasan resmi dilihat dari 3 sisi: tampilan utama, sisi panduan V60,
                  dan sisi 4 keunggulan mutu. Halal {SITE_CONFIG.halalId}.
                </p>
              </div>
              <div className="strip-3-views">
                {robustaProduct.images.map((img, i) => (
                  <Link
                    key={img}
                    to={`/product/${robustaProduct.slug}?angle=${i}`}
                    className={`strip-view-tile ${
                      i === 0 ? 'strip-view-tile--front' : 'strip-view-tile--gusset'
                    }`}
                    title={robustaProduct.angleLabels?.[i] || `Sudut ${i + 1}`}
                  >
                    <img src={img} alt={robustaProduct.angleLabels?.[i] || robustaProduct.name} />
                  </Link>
                ))}
              </div>
            </div>

            <div className="home-products-grid">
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
        <section className="home-categories">
          <div className="container">
            <h2 className="home-section-heading">Koleksi kategori sesuai kebutuhan seduh.</h2>
            <div className="cat-2x2-grid">
              {categories.map((cat) => (
                <Link key={cat.cat} to={`/shop?cat=${cat.cat}`} className="cat-card">
                  <div>
                    <h3 className="cat-card__title">
                      {cat.title.split('\n').map((line, idx) => (
                        <React.Fragment key={idx}>
                          {line}
                          {idx === 0 && <br />}
                        </React.Fragment>
                      ))}
                    </h3>
                    <p className="cat-card__sub">{cat.sub}</p>
                    <span className="cat-card__pill">Lihat Produk</span>
                  </div>
                  {cat.image ? (
                    <div className="cat-card__tile cat-card__tile--photo">
                      <img src={cat.image} alt={cat.title} />
                    </div>
                  ) : (
                    <div className="cat-card__tile cat-card__tile--icon">
                      <ProductVisual type={cat.icon} size="md" theme="dark" />
                    </div>
                  )}
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Social Feed 4x2 */}
        <section className="home-social">
          <div className="container">
            <div className="social-profile-row">
              <img
                src="/assets/images/c030781a8b6a17624db8db52.png"
                alt="Avatar Calanande"
                className="social-avatar"
              />
              <div>
                <p className="social-handles">
                  @{SITE_CONFIG.channels.instagramHandle} &nbsp;·&nbsp; @
                  {SITE_CONFIG.channels.tiktokHandle}
                </p>
                <p className="social-bio">
                  Dari biji ke cangkir, penuh cerita · Edukasi kopi • Tips seduh · Bisnis{' '}
                  {SITE_CONFIG.channels.businessHandle}
                </p>
              </div>
            </div>

            <div className="social-4x2-grid">
              {SOCIAL_FEED.map((item) => {
                if (item.mode === 'light-stage') {
                  return (
                    <Link key={item.id} to={item.href} className="feed-tile feed-tile--light">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="feed-tile__stage-img"
                      />
                      <div className="feed-tile__foot">
                        <div className="feed-tile__tag-dark-gold">{item.tag}</div>
                        <div
                          className="feed-tile__caption"
                          style={{ color: 'var(--text-ink)' }}
                        >
                          {item.title}
                        </div>
                      </div>
                    </Link>
                  );
                }

                const content = (
                  <>
                    <img
                      src={item.image}
                      alt={item.title}
                      className="feed-tile__img"
                      onError={(e) => {
                        e.currentTarget.src = item.fallback;
                      }}
                    />
                    <div className="feed-tile__grad" />
                    {item.mode === 'dark-gold' ? (
                      <>
                        <div />
                        <div className="feed-tile__foot">
                          <div className="feed-tile__tag-gold">{item.tag}</div>
                          <div className="feed-tile__caption">{item.title}</div>
                        </div>
                      </>
                    ) : (
                      <>
                        <span className="feed-tile__pill">{item.tag}</span>
                        <div className="feed-tile__caption">{item.title}</div>
                      </>
                    )}
                  </>
                );

                return item.isInternal ? (
                  <Link key={item.id} to={item.href} className="feed-tile">
                    {content}
                  </Link>
                ) : (
                  <a
                    key={item.id}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="feed-tile"
                  >
                    {content}
                  </a>
                );
              })}
            </div>

            <div className="social-cta-row">
              <a
                href={SITE_CONFIG.channels.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="social-btn-ig"
              >
                <InstagramIcon size={15} />
                <span>Follow @{SITE_CONFIG.channels.instagramHandle}</span>
              </a>
              <a
                href={SITE_CONFIG.channels.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="social-btn-tiktok"
              >
                <TikTokIcon size={15} color="#f9f6f0" />
                <span>Ikuti @{SITE_CONFIG.channels.tiktokHandle}</span>
              </a>
              <button
                type="button"
                className="social-btn-wa"
                onClick={() => openGeneralWhatsApp()}
              >
                <WhatsAppIcon size={15} />
                <span>Order via WhatsApp</span>
              </button>
            </div>
          </div>
        </section>
      </div>

      {/* ==================== TABLET VIEW (640px - 1023px) ==================== */}
      <div className="only-tablet">
        <section className="home-tablet-hero">
          <div className="tablet-hero__backdrop">
            <img
              src="/assets/images/8caceca8470e00d062098cc6.jpg"
              alt="Calanande 100% Robusta"
            />
            <div className="tablet-hero__seam" />
          </div>
          <div className="tablet-hero__copy">
            <h1 className="tablet-hero__title">
              Dari biji ke cangkir,
              <br />
              penuh cerita.
            </h1>
            <p className="tablet-hero__lead">
              Kopi 100% Robusta (200g) &amp; perlengkapan seduh rumahan berstandar Halal{' '}
              {SITE_CONFIG.halalId}.
            </p>
            <ChannelChips variant="dark" />
          </div>
        </section>

        <section className="tablet-products">
          <div className="collection-header" style={{ marginBottom: 24 }}>
            <h2 className="font-display" style={{ fontSize: 34, margin: 0 }}>
              Koleksi kopi &amp; alat seduh.
            </h2>
            <Link to="/shop" className="more-collections-btn">
              <span>Lihat Semua</span>
              <ArrowRight size={14} />
            </Link>
          </div>
          <div className="tablet-products__grid">
            {PRODUCTS.map((product) => (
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
      <div className="only-mobile">
        <section className="home-mobile-hero">
          <form onSubmit={handleMobileSearchSubmit} className="m-search-box">
            <Search size={14} color="var(--muted-slate)" />
            <input
              type="text"
              value={mobileQuery}
              onChange={(e) => setMobileQuery(e.target.value)}
              placeholder="Cari kopi 200g, tumbler, V60..."
              aria-label="Cari produk"
            />
          </form>

          <div className="m-hero-card">
            <img
              src="/assets/images/8caceca8470e00d062098cc6.jpg"
              alt=""
              className="m-hero-card__bg"
            />
            <div className="m-hero-card__inner">
              <h1 className="m-hero-card__title">Dari biji ke cangkir, penuh cerita.</h1>
              <p className="m-hero-card__lead">
                100% Robusta (200g) &amp; perlengkapan seduh rumahan berstandar Halal{' '}
                {SITE_CONFIG.halalId}.
              </p>
              <Link to="/product/calanande-100-robusta-200g" className="m-hero-card__stage">
                <img
                  src="/assets/images/8caceca8470e00d062098cc6.jpg"
                  alt="Calanande 100% Robusta 200g"
                />
              </Link>
              <button
                type="button"
                className="m-hero-card__cta"
                onClick={() => openGeneralWhatsApp()}
              >
                <WhatsAppIcon size={15} />
                <span>Pesan Sekarang via WhatsApp</span>
              </button>
              <ChannelChips variant="glass" />
            </div>
          </div>
        </section>

        <section className="m-intro-band">
          <h2>Keunggulan kopi yang terasa otentik.</h2>
          <p>
            Harga transparan, Halal {SITE_CONFIG.halalId}, 100% biji kopi pilihan, mudah diseduh
            pemula, &amp; order cepat via WhatsApp.
          </p>
        </section>

        <section className="m-products-band">
          <h2>Koleksi kopi &amp; alat seduh.</h2>
          <div className="m-products-stack">
            {PRODUCTS.slice(0, 3).map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                variant="inline-cart"
                metaText={product.mobileMeta}
              />
            ))}
          </div>
          <Link to="/shop" className="m-more-skus-pill">
            + Lihat Semua {PRODUCTS.length} Produk &amp; Alat Seduh
          </Link>
        </section>

        <section className="m-guide-band">
          <h2>Feed &amp; tips @{SITE_CONFIG.channels.tiktokHandle}</h2>
          <div className="m-guide-list">
            <div>
              <strong>01 · Quality in Every Grind</strong> (13.4K views) — sesuaikan gilingan V60
              &amp; tubruk.
            </div>
            <div>
              <strong>02 · Beda Roast Level</strong> Light, Medium, Dark (@
              {SITE_CONFIG.channels.instagramHandle}).
            </div>
            <div>
              <strong>03 · Simpan bubuk kopi</strong> di Toples 680ml (Rp 60.000) agar tetap segar.
            </div>
          </div>
        </section>

        <section className="m-cta-band">
          <h2>Order Mudah via WhatsApp</h2>
          <p>
            Ikuti @{SITE_CONFIG.channels.instagramHandle} (IG) &amp; @
            {SITE_CONFIG.channels.tiktokHandle} (TikTok) · B2B {SITE_CONFIG.channels.businessHandle}
            .
          </p>
          <button
            type="button"
            className="m-cta-band__btn"
            onClick={() => openGeneralWhatsApp()}
          >
            <span>Pesan via WhatsApp</span>
            <WhatsAppIcon size={16} />
          </button>
          <ChannelChips variant="light" />
        </section>
      </div>
    </div>
  );
};
