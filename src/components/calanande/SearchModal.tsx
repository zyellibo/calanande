'use client';

import { ArrowRight, Search, X } from 'lucide-react';
import { useLocale } from 'next-intl';
import { useEffect, useState } from 'react';

import { formatRupiah } from '@/config/calanande';
import { useRouter } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';
import { useStorefrontStore } from '@/stores';
import type { ProductVO } from '@/types/value-objects';

import { ProductVisual } from './ProductVisual';

export function SearchModal({ products }: { products: readonly ProductVO[] }) {
  const locale = useLocale() as Locale;
  const searchOpen = useStorefrontStore((s) => s.searchOpen);
  const setSearchOpen = useStorefrontStore((s) => s.setSearchOpen);
  const [query, setQuery] = useState('');
  const router = useRouter();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSearchOpen(false);
    };
    if (searchOpen) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [searchOpen, setSearchOpen]);

  if (!searchOpen) return null;

  const q = query.trim().toLowerCase();
  const results = q
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.shortDesc.toLowerCase().includes(q) ||
          p.categoryMeta.toLowerCase().includes(q),
      )
    : products;

  const closeModal = () => {
    setSearchOpen(false);
    setQuery('');
  };

  const goShopWithQuery = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    closeModal();
    router.push(trimmed ? `/shop?q=${encodeURIComponent(trimmed)}` : '/shop');
  };

  return (
    <div
      className="bg-foreground/55 fixed inset-0 z-[1500] flex items-center justify-center p-5 backdrop-blur-xs"
      onClick={closeModal}
      role="dialog"
      aria-modal="true"
      aria-label="Cari produk Calanande"
    >
      <div
        className="bg-card border-border max-h-[90vh] w-full max-w-[580px] overflow-y-auto rounded-2xl border p-7 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-3.5 flex items-center justify-between">
          <span className="font-display text-[22px]">
            {locale === 'en' ? 'Search Calanande Collection' : 'Cari Koleksi Calanande'}
          </span>
          <button
            type="button"
            onClick={closeModal}
            aria-label="Tutup pencarian"
            className="border-border bg-background inline-flex size-8 items-center justify-center rounded-full border"
          >
            <X size={16} />
          </button>
        </div>

        <form onSubmit={goShopWithQuery} className="mb-4.5 flex gap-2">
          <div className="bg-background border-border flex h-11 flex-1 items-center gap-2 rounded-lg border px-3">
            <Search size={16} className="text-foreground-muted" />
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                locale === 'en'
                  ? 'Search 200g coffee, tumbler, V60, canister...'
                  : 'Cari kopi 200g, tumbler, V60, atau toples...'
              }
              className="text-foreground w-full border-none bg-transparent text-sm outline-none"
            />
          </div>
          <button
            type="submit"
            className="bg-primary text-primary-foreground border-primary hover:bg-primary-hover inline-flex h-11 items-center justify-center rounded-lg border px-4.5 text-[13px] font-semibold transition-colors"
          >
            {locale === 'en' ? 'Open Catalog' : 'Buka Katalog'}
          </button>
        </form>

        <div className="flex flex-col gap-2">
          {results.length === 0 ? (
            <p className="text-foreground-muted py-5 text-center text-sm">
              {locale === 'en'
                ? `No products found for "${query}".`
                : `Tidak ditemukan produk untuk "${query}".`}
            </p>
          ) : (
            results.map((p) => {
              const firstImg = p.images[0];
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    closeModal();
                    router.push(`/product/${p.slug}`);
                  }}
                  className="border-border bg-card hover:border-primary flex items-center justify-between gap-3 rounded-xl border p-2.5 text-left transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="bg-surface flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-lg">
                      {firstImg ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={firstImg.url}
                          alt={firstImg.alt}
                          className="size-full object-cover"
                        />
                      ) : (
                        <ProductVisual type={p.placeholderIcon} size="sm" />
                      )}
                    </div>
                    <div>
                      <div className="text-foreground text-sm font-semibold">{p.name}</div>
                      <div className="text-foreground-muted text-xs">
                        {p.categoryMeta} · {formatRupiah(p.price, locale)}
                      </div>
                    </div>
                  </div>
                  <ArrowRight size={15} className="text-primary shrink-0" />
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
SearchModal.displayName = 'SearchModal';
