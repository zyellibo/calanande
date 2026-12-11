'use client';

import { ShoppingBag } from 'lucide-react';
import { useLocale } from 'next-intl';

import { formatRupiah } from '@/config/calanande';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';
import { cn } from '@/lib/cn';
import { useStorefrontStore } from '@/stores';
import type { ProductVO } from '@/types/value-objects';

import { WhatsAppIcon } from './BrandIcons';
import { ProductVisual } from './ProductVisual';

export interface ProductCardProps {
  product: ProductVO;
  variant?: 'home-full-cta' | 'inline-cart' | 'inline-wa';
  compactMedia?: boolean;
  metaText?: string;
}

export function ProductCard({
  product,
  variant = 'inline-cart',
  compactMedia = false,
  metaText,
}: ProductCardProps) {
  const locale = useLocale() as Locale;
  const addToCart = useStorefrontStore((s) => s.addToCart);
  const openProductWhatsApp = useStorefrontStore((s) => s.openProductWhatsApp);

  const primaryImage = product.images[0];
  const hasPhoto = Boolean(primaryImage);
  const meta = metaText || product.shopMeta;
  const isInquiryOnly = product.price === null;

  return (
    <article className="bg-card border-border hover:border-border-strong group flex flex-col rounded-xl border p-4 shadow-xs transition-all duration-150 hover:-translate-y-0.5 hover:shadow-md">
      <Link
        href={`/product/${product.slug}`}
        className={cn(
          'border-border relative mb-3.5 flex w-full flex-col items-center justify-center gap-2.5 overflow-hidden rounded-lg border',
          compactMedia ? 'aspect-[16/10]' : 'aspect-square',
          hasPhoto ? 'bg-gold-warm' : 'bg-surface',
        )}
        aria-label={`Lihat detail ${product.name}`}
      >
        {product.isNew && (
          <span className="bg-primary/90 text-primary-foreground absolute top-2.5 left-2.5 z-10 rounded-full px-2.5 py-0.5 text-[10.5px] font-bold tracking-wider uppercase">
            {locale === 'en' ? 'Featured' : 'Pilihan'}
          </span>
        )}
        {primaryImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={primaryImage.url}
            alt={primaryImage.alt}
            className="size-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <ProductVisual
            type={product.placeholderIcon}
            size="md"
            label={product.availabilityLabel}
          />
        )}
      </Link>

      <div className="text-gold-meta mb-1 text-[11px] font-semibold">{meta}</div>

      <Link href={`/product/${product.slug}`}>
        <h3 className="text-foreground mb-1.5 text-[15px] leading-snug font-bold">
          {product.name}
        </h3>
      </Link>

      <p className="text-foreground-muted mb-3.5 flex-1 text-[12.5px] leading-relaxed">
        {product.shortDesc}
      </p>

      {variant === 'home-full-cta' ? (
        <>
          <div
            className={cn(
              isInquiryOnly
                ? 'text-gold-meta text-[13px] font-semibold'
                : 'text-primary text-[14.5px] font-bold',
            )}
          >
            {formatRupiah(product.price, locale)}
          </div>
          <button
            type="button"
            onClick={() => addToCart(product, 1)}
            className="bg-primary text-primary-foreground border-primary hover:bg-primary-hover mt-3 inline-flex h-9 w-full items-center justify-center gap-2 rounded-lg border text-[12.5px] font-semibold transition-colors"
          >
            <ShoppingBag size={14} />
            <span>{locale === 'en' ? 'Add to Cart' : 'Tambah ke Keranjang'}</span>
          </button>
        </>
      ) : (
        <div className="mt-auto flex items-center justify-between gap-2">
          <div
            className={cn(
              isInquiryOnly
                ? 'text-gold-meta text-[13px] font-semibold'
                : 'text-primary text-[14.5px] font-bold',
            )}
          >
            {formatRupiah(product.price, locale)}
          </div>
          {variant === 'inline-wa' ? (
            <button
              type="button"
              onClick={() => openProductWhatsApp(product)}
              className="bg-primary text-primary-foreground border-primary hover:bg-primary-hover inline-flex h-[30px] items-center gap-1.5 rounded-full border px-3 text-[11.5px] font-semibold whitespace-nowrap transition-colors"
            >
              <WhatsAppIcon size={12} />
              <span>{locale === 'en' ? 'Order' : 'Pesan'}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => addToCart(product, 1)}
              className="bg-primary text-primary-foreground border-primary hover:bg-primary-hover inline-flex h-[30px] items-center gap-1.5 rounded-full border px-3 text-[11.5px] font-semibold whitespace-nowrap transition-colors"
            >
              <ShoppingBag size={12} />
              <span>{locale === 'en' ? '+ Cart' : '+ Keranjang'}</span>
            </button>
          )}
        </div>
      )}
    </article>
  );
}
ProductCard.displayName = 'ProductCard';
