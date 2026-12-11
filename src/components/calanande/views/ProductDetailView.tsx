'use client';

import { MessageCircle, Minus, Plus, ShieldCheck, ShoppingBag } from 'lucide-react';
import { useState } from 'react';

import { CALANANDE_CONFIG, formatRupiah } from '@/config/calanande';
import { Link } from '@/i18n/navigation';
import { cn } from '@/lib/cn';
import { useStorefrontStore } from '@/stores';
import type { ProductVO } from '@/types/value-objects';

import { InstagramIcon, TikTokIcon } from '../BrandIcons';
import { ProductCard } from '../ProductCard';
import { ProductVisual } from '../ProductVisual';

export function ProductDetailView({
  product,
  relatedProducts,
  initialAngle = 0,
}: {
  product: ProductVO;
  relatedProducts: readonly ProductVO[];
  initialAngle?: number;
}) {
  return (
    <ProductDetailContent
      key={`${product.id}-${initialAngle}`}
      product={product}
      relatedProducts={relatedProducts}
      initialAngle={initialAngle}
    />
  );
}
ProductDetailView.displayName = 'ProductDetailView';

function ProductDetailContent({
  product,
  relatedProducts,
  initialAngle,
}: {
  product: ProductVO;
  relatedProducts: readonly ProductVO[];
  initialAngle: number;
}) {
  const addToCart = useStorefrontStore((s) => s.addToCart);
  const openProductWhatsApp = useStorefrontStore((s) => s.openProductWhatsApp);

  const [activeAngle, setActiveAngle] = useState(
    initialAngle >= 0 && initialAngle < product.images.length ? initialAngle : 0,
  );
  const defaultVariantId =
    product.slug === 'calanande-100-robusta-200g' ? 'medium' : product.variants[0]?.id || 'default';
  const [selectedVariantId, setSelectedVariantId] = useState(defaultVariantId);
  const [qty, setQty] = useState(1);

  const selectedVariant = product.variants.find((v) => v.id === selectedVariantId);
  const activeImage = product.images[activeAngle];
  const hasImages = product.images.length > 0;
  const categoryLabel = product.categoryMeta.split('·')[0]?.trim() || product.category;

  return (
    <main>
      <section className="bg-background py-5 pb-10 sm:py-7 sm:pb-16">
        <div className="container-page">
          <nav
            className="text-foreground-muted mb-6 flex flex-wrap items-center gap-2 text-[12.5px]"
            aria-label="Breadcrumb"
          >
            <Link href="/shop" className="hover:text-primary hover:underline">
              Shop
            </Link>
            <span>/</span>
            <Link
              href={`/shop?cat=${product.category}`}
              className="hover:text-primary hover:underline"
            >
              {categoryLabel}
            </Link>
            <span>/</span>
            <span className="text-foreground font-medium">{product.name}</span>
          </nav>

          <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-[540px_1fr] lg:gap-12">
            {/* Left: Gallery */}
            <div>
              <div className="bg-card border-border relative flex aspect-square w-full flex-col items-center justify-center overflow-hidden rounded-2xl border p-3 shadow-xs">
                {hasImages && activeImage ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={activeImage.url}
                    alt={activeImage.alt}
                    className="size-full rounded-lg object-contain"
                  />
                ) : (
                  <ProductVisual
                    type={product.placeholderIcon}
                    size="lg"
                    label={product.availabilityLabel}
                  />
                )}

                <div className="bg-card/95 border-border text-foreground absolute bottom-5 left-5 inline-flex h-8 items-center gap-1.5 rounded-full border px-3 text-xs font-semibold shadow-sm">
                  <ShieldCheck size={15} className="text-primary" />
                  <span>
                    {product.category === 'kopi'
                      ? `Halal ${CALANANDE_CONFIG.halalId} · Single Origin 200g`
                      : product.availabilityLabel}
                  </span>
                </div>
              </div>

              {product.images.length > 1 && (
                <div className="mt-3.5 grid grid-cols-3 gap-3">
                  {product.images.map((img, i) => (
                    <button
                      key={img.url}
                      type="button"
                      onClick={() => setActiveAngle(i)}
                      aria-label={img.angleLabel || `Sudut ${i + 1}`}
                      className={cn(
                        'flex h-[118px] items-center justify-center overflow-hidden rounded-xl border p-1.5 transition-all hover:-translate-y-0.5',
                        i === 0 ? 'bg-card' : 'bg-surface',
                        activeAngle === i
                          ? 'border-primary ring-primary/15 ring-2'
                          : 'border-border',
                      )}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={img.url}
                        alt={img.alt}
                        className="size-full rounded-lg object-contain"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right: Info & Purchase */}
            <div>
              <h1 className="font-display text-foreground mb-3 text-[32px] leading-[1.1] font-medium lg:text-[42px]">
                {product.shortName}
              </h1>
              <p className="text-foreground-muted mb-4.5 text-[14.5px] leading-relaxed">
                {product.detailSummary}
              </p>

              <div className="mb-5.5 flex flex-wrap items-center gap-3.5">
                <div
                  className={cn(
                    'font-bold',
                    product.price === null
                      ? 'text-gold-meta text-lg'
                      : 'text-primary text-xl lg:text-2xl',
                  )}
                >
                  {formatRupiah(product.price)}
                </div>
                <div className="bg-sage border-border-sage text-primary inline-flex h-[26px] items-center gap-1.5 rounded-full border px-3 text-xs font-semibold">
                  <span className="bg-primary size-[7px] rounded-full" />
                  <span>{product.availabilityLabel}</span>
                </div>
              </div>

              <div className="bg-card border-border mb-6 rounded-2xl border p-4 shadow-xs sm:p-5.5">
                {product.variants.length > 0 && (
                  <>
                    <div className="mb-2.5 flex items-center justify-between text-[12.5px]">
                      <span className="text-foreground font-bold">
                        {product.variantsLabel || 'Pilih Varian'}
                      </span>
                      <span className="text-foreground-muted text-xs">{product.variantsHint}</span>
                    </div>
                    <div
                      className="mb-4 grid gap-1.5 sm:gap-2.5"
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
                            className={cn(
                              'rounded-lg border px-1.5 py-2 text-center transition-colors sm:px-2.5 sm:py-2.5 sm:text-left',
                              active ? 'bg-sage border-primary' : 'bg-background border-border',
                            )}
                          >
                            <span
                              className={cn(
                                'block text-[12.5px] font-semibold',
                                active ? 'text-primary' : 'text-foreground',
                              )}
                            >
                              {v.label}
                            </span>
                            <span className="text-foreground-muted mt-0.5 hidden text-[11px] sm:block">
                              {v.sublabel}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </>
                )}

                <div className="mb-2.5 flex items-center gap-2.5">
                  <div
                    className="border-border bg-background flex h-12 w-[106px] shrink-0 items-center justify-between rounded-full border px-2.5"
                    aria-label="Jumlah pembelian"
                  >
                    <button
                      type="button"
                      onClick={() => setQty((q) => Math.max(1, q - 1))}
                      aria-label="Kurangi jumlah"
                      className="text-foreground hover:bg-surface inline-flex size-6.5 items-center justify-center rounded-full border-none bg-transparent"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="text-sm font-bold">{qty}</span>
                    <button
                      type="button"
                      onClick={() => setQty((q) => q + 1)}
                      aria-label="Tambah jumlah"
                      className="text-foreground hover:bg-surface inline-flex size-6.5 items-center justify-center rounded-full border-none bg-transparent"
                    >
                      <Plus size={14} />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      addToCart(product, qty, selectedVariant?.id, selectedVariant?.label)
                    }
                    className="bg-primary text-primary-foreground border-primary hover:bg-primary-hover inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full border text-sm font-semibold transition-colors"
                  >
                    <ShoppingBag size={16} />
                    <span>Tambah ke Keranjang</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => openProductWhatsApp(product, selectedVariant?.label, qty)}
                  className="bg-card border-border text-foreground hover:border-primary hover:bg-background inline-flex h-[42px] w-full items-center justify-center gap-2 rounded-full border text-[13px] font-medium transition-colors"
                >
                  <MessageCircle size={15} className="text-primary" />
                  <span>Tanya &amp; Pesan Cepat via WhatsApp</span>
                </button>
              </div>

              <div className="mb-5">
                <h2 className="text-foreground mb-2.5 text-[13.5px] font-bold">
                  Spesifikasi &amp; Karakter Produk
                </h2>
                {product.specs.map((spec, idx) => (
                  <div
                    key={spec.label}
                    className={cn(
                      'border-border flex items-center justify-between gap-4 border-t py-2.5 text-[13px]',
                      idx === product.specs.length - 1 && 'border-b',
                    )}
                  >
                    <span className="text-foreground-muted">{spec.label}</span>
                    <span className="text-foreground text-right font-semibold">{spec.value}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <span className="text-foreground-muted text-[12.5px]">Ikuti update seduhan:</span>
                <a
                  href={CALANANDE_CONFIG.channels.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-card border-border text-foreground hover:border-primary inline-flex h-8 items-center gap-2 rounded-full border px-3.5 text-xs font-medium transition-colors"
                >
                  <InstagramIcon size={15} />
                  <span>{CALANANDE_CONFIG.channels.instagramHandle}</span>
                </a>
                <a
                  href={CALANANDE_CONFIG.channels.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-card border-border text-foreground hover:border-primary inline-flex h-8 items-center gap-2 rounded-full border px-3.5 text-xs font-medium transition-colors"
                >
                  <TikTokIcon size={15} />
                  <span>{CALANANDE_CONFIG.channels.tiktokHandle}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface border-border border-t py-9 lg:py-14">
        <div className="container-page">
          <h2 className="font-display mb-6 text-[28px] lg:text-[34px]">
            Perlengkapan seduh pendamping pilihan.
          </h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
    </main>
  );
}
