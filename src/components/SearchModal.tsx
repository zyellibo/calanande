import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { formatRupiah } from '../data/siteConfig';
import { useStore } from '../context/useStore';
import { ProductVisual } from './ProductVisual';

export const SearchModal: React.FC = () => {
  const { searchOpen, setSearchOpen } = useStore();
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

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
    ? PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.shortDesc.toLowerCase().includes(q) ||
          p.categoryMeta.toLowerCase().includes(q)
      )
    : PRODUCTS;

  const closeModal = () => {
    setSearchOpen(false);
    setQuery('');
  };

  const goShopWithQuery = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    closeModal();
    navigate(trimmed ? `/shop?q=${encodeURIComponent(trimmed)}` : '/shop');
  };

  return (
    <div
      className="modal-backdrop"
      onClick={closeModal}
      role="dialog"
      aria-modal="true"
      aria-label="Cari produk Calanande"
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 580 }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 14,
          }}
        >
          <span className="font-display" style={{ fontSize: 22 }}>
            Cari Koleksi Calanande
          </span>
          <button
            type="button"
            onClick={closeModal}
            aria-label="Tutup pencarian"
            style={{
              width: 32,
              height: 32,
              borderRadius: 999,
              border: '1px solid var(--border-hairline)',
              backgroundColor: 'var(--bg-ivory)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <X size={16} />
          </button>
        </div>

        <form onSubmit={goShopWithQuery} style={{ display: 'flex', gap: 8, marginBottom: 18 }}>
          <div
            style={{
              flex: 1,
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              backgroundColor: 'var(--bg-ivory)',
              border: '1px solid var(--border-hairline)',
              borderRadius: 10,
              padding: '0 12px',
              height: 44,
            }}
          >
            <Search size={16} color="var(--muted-slate)" />
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari kopi 200g, tumbler, V60, atau toples..."
              style={{
                border: 'none',
                background: 'transparent',
                outline: 'none',
                width: '100%',
                fontSize: 14,
                color: 'var(--text-ink)',
              }}
            />
          </div>
          <button
            type="submit"
            className="btn-forest"
            style={{ borderRadius: 10, padding: '0 18px', height: 44, fontSize: 13 }}
          >
            Buka Katalog
          </button>
        </form>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {results.length === 0 ? (
            <p style={{ textAlign: 'center', color: 'var(--muted-slate)', padding: '20px 0' }}>
              Tidak ditemukan produk untuk &ldquo;{query}&rdquo;.
            </p>
          ) : (
            results.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  closeModal();
                  navigate(`/product/${p.slug}`);
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 12,
                  padding: 10,
                  borderRadius: 12,
                  border: '1px solid var(--border-hairline)',
                  backgroundColor: 'var(--raised-white)',
                  textAlign: 'left',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: 8,
                      backgroundColor: 'var(--surface-stone)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      overflow: 'hidden',
                      flexShrink: 0,
                    }}
                  >
                    {p.images[0] ? (
                      <img
                        src={p.images[0]}
                        alt={p.name}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    ) : (
                      <ProductVisual type={p.placeholderIcon} size="sm" />
                    )}
                  </div>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-ink)' }}>
                      {p.name}
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--muted-slate)' }}>
                      {p.categoryMeta} · {formatRupiah(p.price)}
                    </div>
                  </div>
                </div>
                <ArrowRight size={15} color="var(--accent-forest)" />
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
