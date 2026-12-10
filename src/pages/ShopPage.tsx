import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { PRODUCTS, type ProductCategory } from '../data/products';
import { SITE_CONFIG } from '../data/siteConfig';
import { ChannelChips } from '../components/ChannelChips';
import { ProductCard } from '../components/ProductCard';
import './ShopPage.css';

type FilterCat = 'all' | ProductCategory | 'alat';
type SortMode = 'featured' | 'price-asc' | 'price-desc';

export const ShopPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCat = (searchParams.get('cat') as FilterCat) || 'all';
  const query = searchParams.get('q') || '';
  const [sortMode, setSortMode] = useState<SortMode>('featured');

  const handleCatChange = (cat: FilterCat) => {
    const next = new URLSearchParams(searchParams);
    if (cat === 'all') next.delete('cat');
    else next.set('cat', cat);
    setSearchParams(next, { replace: true });
  };

  const handleQueryChange = (val: string) => {
    const next = new URLSearchParams(searchParams);
    if (!val.trim()) next.delete('q');
    else next.set('q', val);
    setSearchParams(next, { replace: true });
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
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
  }, [activeCat, query, sortMode]);

  const pills: { id: FilterCat; label: string }[] = [
    { id: 'all', label: `Semua (${PRODUCTS.length})` },
    { id: 'kopi', label: 'Kopi 200g' },
    { id: 'drinkware', label: 'Tumbler & Mug' },
    { id: 'filter', label: 'Filter V60' },
    { id: 'storage', label: 'Toples 680ml' },
  ];

  return (
    <div>
      <section className="shop-header">
        <div className="container">
          <h1 className="shop-header__title">Kopi 100% Robusta &amp; perlengkapan seduh harian.</h1>
          <p className="shop-header__sub">
            Kemasan 200g bersertifikat Halal, lengkap dengan tumbler 500ml, mug 200ml, kertas filter
            V60, dan toples kedap udara mulai Rp 22.500.
          </p>

          <div className="shop-controls">
            <div className="shop-pills" role="tablist" aria-label="Filter kategori produk">
              {pills.map((pill) => (
                <button
                  key={pill.id}
                  type="button"
                  role="tab"
                  aria-selected={activeCat === pill.id}
                  className={`shop-pill ${activeCat === pill.id ? 'shop-pill--active' : ''}`}
                  onClick={() => handleCatChange(pill.id)}
                >
                  {pill.label}
                </button>
              ))}
            </div>

            <div className="shop-right-tools">
              <div className="shop-search">
                <Search size={14} color="var(--muted-slate)" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => handleQueryChange(e.target.value)}
                  placeholder="Cari kopi, tumbler, atau V60..."
                  aria-label="Cari produk di katalog"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => handleQueryChange('')}
                    aria-label="Hapus pencarian"
                    style={{
                      background: 'none',
                      border: 'none',
                      padding: 0,
                      display: 'inline-flex',
                      color: 'var(--muted-slate)',
                    }}
                  >
                    <X size={14} />
                  </button>
                )}
              </div>

              <select
                className="shop-sort"
                value={sortMode}
                onChange={(e) => setSortMode(e.target.value as SortMode)}
                aria-label="Urutkan produk"
              >
                <option value="featured">Urutan: Pilihan</option>
                <option value="price-asc">Harga: Terendah</option>
                <option value="price-desc">Harga: Tertinggi</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      <section className="shop-body">
        <div className="container">
          <div className="shop-result-meta">
            <span>
              Menampilkan <strong>{filtered.length}</strong> dari {PRODUCTS.length} produk
            </span>
            {(activeCat !== 'all' || query) && (
              <button
                type="button"
                className="shop-reset-link"
                onClick={() => {
                  setSearchParams({}, { replace: true });
                  setSortMode('featured');
                }}
              >
                Reset filter
              </button>
            )}
          </div>

          {filtered.length === 0 ? (
            <div className="shop-empty">
              <h2 className="font-display" style={{ fontSize: 26, margin: '0 0 8px' }}>
                Produk tidak ditemukan
              </h2>
              <p style={{ color: 'var(--muted-slate)', margin: '0 0 18px', fontSize: 14 }}>
                Tidak ada item yang cocok dengan filter atau kata kunci &ldquo;{query}&rdquo;.
              </p>
              <button
                type="button"
                className="btn-forest"
                style={{ height: 40, padding: '0 20px', fontSize: 13 }}
                onClick={() => {
                  setSearchParams({}, { replace: true });
                }}
              >
                Tampilkan Semua Produk
              </button>
            </div>
          ) : (
            <div className="shop-grid">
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

          <div className="shop-cta-strip">
            <div>
              <h2 className="shop-cta-strip__title">
                Pesan Eceran &amp; Grosir ({SITE_CONFIG.channels.businessHandle})
              </h2>
              <p className="shop-cta-strip__sub">
                Klik pesan WhatsApp atau ikuti update produk di Instagram &amp; TikTok resmi.
              </p>
            </div>
            <ChannelChips variant="light" />
          </div>
        </div>
      </section>
    </div>
  );
};
