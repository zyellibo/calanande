'use client';

import { Search, X } from 'lucide-react';
import { useSearchParams } from 'next/navigation';
import { useMemo, useState } from 'react';

import { CALANANDE_CONFIG } from '@/config/calanande';
import { usePathname, useRouter } from '@/i18n/navigation';
import { cn } from '@/lib/cn';
import type { ProductCategory, ProductVO } from '@/types/value-objects';

import { ChannelChips } from '../ChannelChips';
import { ProductCard } from '../ProductCard';

type FilterCat = 'all' | ProductCategory | 'alat';
type SortMode = 'featured' | 'price-asc' | 'price-desc';

export function ShopView({ products }: { products: readonly ProductVO[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const activeCat = (searchParams.get('cat') as FilterCat) || 'all';
  const query = searchParams.get('q') || '';
  const [sortMode, setSortMode] = useState<SortMode>('featured');

  const updateSearch = (updates: { cat?: FilterCat; q?: string }) => {
    const next = new URLSearchParams(searchParams.toString());
    if (updates.cat !== undefined) {
      if (updates.cat === 'all') next.delete('cat');
      else next.set('cat', updates.cat);
    }
    if (updates.q !== undefined) {
      if (!updates.q.trim()) next.delete('q');
      else next.set('q', updates.q);
    }
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = products.filter((p) => {
      const catMatch =
        activeCat === 'all'
          ? true
          : activeCat === 'alat'
            ? p.category !== 'kopi'
            : p.category === activeCat;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.shortDesc.toLowerCase().includes(q) ||
        p.categoryMeta.toLowerCase().includes(q) ||
        p.shopMeta.toLowerCase().includes(q)
      );
    });

    if (sortMode === 'featured') return list;
    return [...list].sort((a, b) => {
      const pa = a.price ?? Number.MAX_SAFE_INTEGER;
      const pb = b.price ?? Number.MAX_SAFE_INTEGER;
      return sortMode === 'price-asc' ? pa - pb : pb - pa;
    });
  }, [products, activeCat, query, sortMode]);

  const pills: { id: FilterCat; label: string }[] = [
    { id: 'all', label: `Semua (${products.length})` },
    { id: 'kopi', label: 'Kopi 200g' },
    { id: 'drinkware', label: 'Tumbler & Mug' },
    { id: 'filter', label: 'Filter V60' },
    { id: 'storage', label: 'Toples 680ml' },
  ];

  return (
    <main>
      <section className="bg-surface border-border border-b py-6 sm:py-8 lg:py-10">
        <div className="container-page">
          <h1 className="font-display text-foreground mb-2.5 text-[30px] leading-[1.15] font-medium sm:text-[34px] lg:text-[40px]">
            Kopi 100% Robusta &amp; perlengkapan seduh harian.
          </h1>
          <p className="text-foreground-muted mb-6 max-w-[820px] text-[14.5px]">
            Kemasan 200g bersertifikat Halal, lengkap dengan tumbler 500ml, mug 200ml, kertas filter
            V60, dan toples kedap udara mulai Rp 22.500.
          </p>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div
              className="flex flex-wrap items-center gap-2"
              role="tablist"
              aria-label="Filter kategori produk"
            >
              {pills.map((pill) => (
                <button
                  key={pill.id}
                  type="button"
                  role="tab"
                  aria-selected={activeCat === pill.id}
                  onClick={() => updateSearch({ cat: pill.id })}
                  className={cn(
                    'h-8 rounded-full border px-3.5 text-[12.5px] transition-colors',
                    activeCat === pill.id
                      ? 'bg-primary border-primary text-primary-foreground font-semibold'
                      : 'border-border bg-card text-foreground hover:border-primary font-medium',
                  )}
                >
                  {pill.label}
                </button>
              ))}
            </div>

            <div className="flex w-full flex-wrap items-center gap-2.5 lg:w-auto">
              <div className="border-border bg-card flex h-9 flex-1 items-center gap-2 rounded-full border px-3 lg:w-[260px] lg:flex-none">
                <Search size={14} className="text-foreground-muted" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => updateSearch({ q: e.target.value })}
                  placeholder="Cari kopi, tumbler, atau V60..."
                  aria-label="Cari produk di katalog"
                  className="text-foreground w-full border-none bg-transparent text-[13px] outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => updateSearch({ q: '' })}
                    aria-label="Hapus pencarian"
                    className="text-foreground-muted inline-flex border-none bg-transparent p-0"
                  >
                    <X size={14} />
                  </button>
                )}
              </div>

              <select
                value={sortMode}
                onChange={(e) => setSortMode(e.target.value as SortMode)}
                aria-label="Urutkan produk"
                className="border-border bg-card text-foreground h-9 cursor-pointer rounded-full border px-3.5 text-[12.5px] font-medium"
              >
                <option value="featured">Urutan: Pilihan</option>
                <option value="price-asc">Harga: Terendah</option>
                <option value="price-desc">Harga: Tertinggi</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-background py-6 pb-10 sm:py-8 sm:pb-14 lg:py-10 lg:pb-16">
        <div className="container-page">
          <div className="text-foreground-muted mb-4.5 flex items-center justify-between text-[12.5px]">
            <span>
              Menampilkan <strong className="text-foreground">{filtered.length}</strong> dari{' '}
              {products.length} produk
            </span>
            {(activeCat !== 'all' || query) && (
              <button
                type="button"
                onClick={() => {
                  router.replace(pathname, { scroll: false });
                  setSortMode('featured');
                }}
                className="text-primary border-none bg-transparent p-0 text-[12.5px] font-semibold underline"
              >
                Reset filter
              </button>
            )}
          </div>

          {filtered.length === 0 ? (
            <div className="bg-card border-border mb-10 rounded-xl border px-6 py-12 text-center">
              <h2 className="font-display mb-2 text-[26px]">Produk tidak ditemukan</h2>
              <p className="text-foreground-muted mb-4.5 text-sm">
                Tidak ada item yang cocok dengan filter atau kata kunci &ldquo;{query}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => router.replace(pathname, { scroll: false })}
                className="bg-primary text-primary-foreground border-primary hover:bg-primary-hover inline-flex h-10 items-center justify-center rounded-full border px-5 text-[13px] font-semibold"
              >
                Tampilkan Semua Produk
              </button>
            </div>
          ) : (
            <div className="mb-10 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-4.5 lg:grid-cols-3 lg:gap-6">
              {filtered.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  variant="inline-cart"
                  metaText={product.shopMeta}
                />
              ))}
            </div>
          )}

          <div className="bg-surface border-border flex flex-wrap items-center justify-between gap-4 rounded-xl border px-6 py-5">
            <div>
              <h2 className="text-foreground mb-0.5 text-[15px] font-bold">
                Pesan Eceran &amp; Grosir ({CALANANDE_CONFIG.channels.businessHandle})
              </h2>
              <p className="text-foreground-muted m-0 text-[12.5px]">
                Klik pesan WhatsApp atau ikuti update produk di Instagram &amp; TikTok resmi.
              </p>
            </div>
            <ChannelChips variant="light" />
          </div>
        </div>
      </section>
    </main>
  );
}
ShopView.displayName = 'ShopView';
