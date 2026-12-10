import React, { useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { ArrowLeft, MessageCircle, Minus, Plus, ShieldCheck, ShoppingBag } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { SITE_CONFIG, formatRupiah } from '../data/siteConfig';
import { useStore } from '../context/useStore';
import { InstagramIcon, TikTokIcon } from '../components/Icons';
import { ProductCard } from '../components/ProductCard';
import { ProductVisual } from '../components/ProductVisual';
import './ProductDetailPage.css';

export const ProductDetailPage: React.FC = () => {
  const { slug } = useParams();
  const [searchParams] = useSearchParams();
  const product = PRODUCTS.find((p) => p.slug === slug);
  const parsedAngle = Number(searchParams.get('angle') || 0);
  const initialAngle = Number.isFinite(parsedAngle) ? parsedAngle : 0;

  if (!product) {
    return (
      <section className="page-band-ivory" style={{ padding: '72px 24px' }}>
        <div className="container" style={{ maxWidth: 540, textAlign: 'center' }}>
          <h1 className="font-display" style={{ fontSize: 34, margin: '0 0 10px' }}>
            Produk tidak ditemukan
          </h1>
          <p style={{ color: 'var(--muted-slate)', margin: '0 0 22px', fontSize: 14.5 }}>
            Produk yang Anda cari tidak tersedia atau tautan telah berubah.
          </p>
          <Link to="/shop" className="btn-forest" style={{ height: 42, padding: '0 22px', fontSize: 13.5 }}>
            <ArrowLeft size={15} />
            <span>Kembali ke Katalog</span>
          </Link>
        </div>
      </section>
    );
  }

  return (
    <ProductDetailContent
      key={`${product.id}-${initialAngle}`}
      product={product}
      initialAngle={initialAngle}
    />
  );
};

const ProductDetailContent: React.FC<{
  product: (typeof PRODUCTS)[number];
  initialAngle: number;
}> = ({ product, initialAngle }) => {
  const { addToCart, openProductWhatsApp } = useStore();

  const [activeAngle, setActiveAngle] = useState(
    initialAngle >= 0 && initialAngle < product.images.length ? initialAngle : 0
  );
  const defaultVariantId =
    product.id === 'robusta-200g'
      ? 'medium'
      : product.variants?.[0]?.id || 'default';
  const [selectedVariantId, setSelectedVariantId] = useState(defaultVariantId);
  const [qty, setQty] = useState(1);

  const selectedVariant = product.variants?.find((v) => v.id === selectedVariantId);
  const relatedProducts = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3);
  const hasImages = product.images.length > 0;

  return (
    <div>
      <section className="detail-body">
        <div className="container">
          <nav className="detail-breadcrumb" aria-label="Breadcrumb">
            <Link to="/shop">Shop</Link>
            <span>/</span>
            <Link to={`/shop?cat=${product.category}`}>
              {product.categoryMeta.split('·')[0].trim()}
            </Link>
            <span>/</span>
            <span style={{ color: 'var(--text-ink)', fontWeight: 500 }}>{product.name}</span>
          </nav>

          <div className="detail-split">
            {/* Left: Gallery */}
            <div>
              <div className="detail-main-stage">
                {hasImages ? (
                  <img
                    src={product.images[activeAngle]}
                    alt={product.name}
                    className="detail-main-stage__img"
                  />
                ) : (
                  <ProductVisual
                    type={product.placeholderIcon}
                    size="lg"
                    label={product.availabilityLabel}
                  />
                )}

                <div className="detail-halal-pill">
                  <ShieldCheck size={15} color="var(--accent-forest)" />
                  <span>
                    {product.category === 'kopi'
                      ? `Halal ${SITE_CONFIG.halalId} · Single Origin 200g`
                      : product.availabilityLabel}
                  </span>
                </div>
              </div>

              {product.images.length > 1 && (
                <div className="detail-angles">
                  {product.images.map((img, i) => (
                    <button
                      key={img}
                      type="button"
                      onClick={() => setActiveAngle(i)}
                      className={`detail-angle-btn ${
                        activeAngle === i ? 'detail-angle-btn--active' : ''
                      }`}
                      style={{
                        backgroundColor: i === 0 ? '#ffffff' : 'var(--surface-stone)',
                      }}
                      aria-label={product.angleLabels?.[i] || `Sudut ${i + 1}`}
                    >
                      <img src={img} alt={product.angleLabels?.[i] || product.name} />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right: Product Info & Purchase Card */}
            <div>
              <h1 className="detail-title">{product.shortName}</h1>
              <p className="detail-summary">{product.detailSummary}</p>

              <div className="detail-price-row">
                <div
                  className="detail-price"
                  style={product.price === null ? { color: 'var(--gold-meta)', fontSize: 18 } : undefined}
                >
                  {formatRupiah(product.price)}
                </div>
                <div className="detail-avail-pill">
                  <span className="detail-avail-dot" />
                  <span>{product.availabilityLabel}</span>
                </div>
              </div>

              <div className="detail-purchase-card">
                {product.variants && product.variants.length > 0 && (
                  <>
                    <div className="roast-head">
                      <span style={{ fontWeight: 700, color: 'var(--text-ink)' }}>
                        {product.variantsLabel || 'Pilih Varian'}
                      </span>
                      <span style={{ color: 'var(--muted-slate)', fontSize: 12 }}>
                        {product.variantsHint}
                      </span>
                    </div>
                    <div
                      className="roast-options"
                      style={{
                        gridTemplateColumns: `repeat(${Math.min(product.variants.length, 3)}, 1fr)`,
                      }}
                    >
                      {product.variants.map((v) => {
                        const active = selectedVariantId === v.id;
                        return (
                          <button
                            key={v.id}
                            type="button"
                            onClick={() => setSelectedVariantId(v.id)}
                            className={`roast-opt ${active ? 'roast-opt--active' : ''}`}
                          >
                            <span className="roast-opt__title">{v.label}</span>
                            <span className="roast-opt__sub">{v.sublabel}</span>
                          </button>
                        );
                      })}
                    </div>
                  </>
                )}

                <div className="purchase-order-row">
                  <div className="qty-stepper" aria-label="Jumlah pembelian">
                    <button
                      type="button"
                      onClick={() => setQty((q) => Math.max(1, q - 1))}
                      aria-label="Kurangi jumlah"
                    >
                      <Minus size={14} />
                    </button>
                    <span>{qty}</span>
                    <button
                      type="button"
                      onClick={() => setQty((q) => q + 1)}
                      aria-label="Tambah jumlah"
                    >
                      <Plus size={14} />
                    </button>
                  </div>

                  <button
                    type="button"
                    className="btn-forest"
                    style={{ flex: 1, height: 48, fontSize: 14 }}
                    onClick={() =>
                      addToCart(product, qty, selectedVariant?.id, selectedVariant?.label)
                    }
                  >
                    <ShoppingBag size={16} />
                    <span>Tambah ke Keranjang</span>
                  </button>
                </div>

                <button
                  type="button"
                  className="btn-pill-outline"
                  style={{ width: '100%', height: 42, fontSize: 13 }}
                  onClick={() => openProductWhatsApp(product, selectedVariant?.label, qty)}
                >
                  <MessageCircle size={15} color="var(--accent-forest)" />
                  <span>Tanya &amp; Pesan Cepat via WhatsApp</span>
                </button>
              </div>

              {/* Specifications */}
              <div className="detail-specs">
                <h2 className="detail-specs__head">Spesifikasi &amp; Karakter Produk</h2>
                {product.specs.map((spec) => (
                  <div key={spec.label} className="detail-spec-row">
                    <span className="detail-spec-k">{spec.label}</span>
                    <span className="detail-spec-v">{spec.value}</span>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                <span style={{ fontSize: 12.5, color: 'var(--muted-slate)' }}>
                  Ikuti update seduhan:
                </span>
                <a
                  href={SITE_CONFIG.channels.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="channel-chip"
                >
                  <InstagramIcon size={15} />
                  <span>{SITE_CONFIG.channels.instagramHandle}</span>
                </a>
                <a
                  href={SITE_CONFIG.channels.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="channel-chip"
                >
                  <TikTokIcon size={15} />
                  <span>{SITE_CONFIG.channels.tiktokHandle}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="related-section">
        <div className="container">
          <h2 className="font-display" style={{ fontSize: 34, margin: '0 0 24px' }}>
            Perlengkapan seduh pendamping pilihan.
          </h2>
          <div className="related-grid">
            {relatedProducts.map((item) => (
              <ProductCard
                key={item.id}
                product={item}
                variant="inline-cart"
                compactMedia
                metaText={item.shopMeta}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
