import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { BREW_METHODS } from '../data/products';
import { ChannelChips } from '../components/ChannelChips';
import './InnerPages.css';

export const CoffeeGuidePage: React.FC = () => {
  const [servings, setServings] = useState(1);

  return (
    <div>
      <section className="page-band-stone">
        <div className="container">
          <h1 className="page-hero-title">Coffee Guide: Menyeduh Kopi Bubuk Kemasan</h1>
          <p className="page-hero-sub">
            Panduan praktis menyeduh kopi bubuk kemasan di rumah. Sesuaikan jumlah cangkir pada
            ringkasan rasio untuk mendapatkan takaran kopi dan air yang pas.
          </p>
        </div>
      </section>

      <section className="page-band-ivory">
        <div className="container">
          <div className="methods-3-grid">
            {BREW_METHODS.map((m) => (
              <article key={m.id} className="method-card">
                <h2 className="method-card__title">{m.name}</h2>
                <div className="method-card__grind">{m.grind}</div>
                <div className="method-card__rule" />
                <p className="method-card__ratio">
                  Takaran awal: {m.coffeeGrams * servings}g kopi · {m.waterMl * servings}ml air (
                  {m.temp})
                </p>
                <p className="method-card__steps">{m.steps}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="page-band-stone" style={{ borderTop: '1px solid var(--border-hairline)', borderBottom: 'none' }}>
        <div className="container">
          <div className="care-split">
            <div className="ratio-table-card">
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 12,
                  flexWrap: 'wrap',
                  marginBottom: 14,
                }}
              >
                <h2 className="font-display" style={{ fontSize: 28, margin: 0 }}>
                  Ringkasan Rasio &amp; Gilingan
                </h2>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span style={{ fontSize: 12, color: 'var(--muted-slate)' }}>Porsi:</span>
                  {[1, 2, 3].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setServings(n)}
                      className={`shop-pill ${servings === n ? 'shop-pill--active' : ''}`}
                      style={{ height: 28, padding: '0 10px', fontSize: 11.5 }}
                    >
                      {n} Cangkir
                    </button>
                  ))}
                </div>
              </div>

              {BREW_METHODS.map((m) => (
                <div key={m.id} className="ratio-row">
                  <strong style={{ color: 'var(--text-ink)' }}>{m.name}</strong>
                  <span style={{ color: 'var(--accent-forest)', fontWeight: 600 }}>
                    {m.grindShort}
                  </span>
                  <span style={{ color: 'var(--muted-slate)' }}>
                    1 : 15 ({m.coffeeGrams * servings}g / {m.waterMl * servings}ml)
                  </span>
                  <span style={{ fontWeight: 600, color: 'var(--text-ink)', textAlign: 'right' }}>
                    {m.time}
                  </span>
                </div>
              ))}
            </div>

            <div>
              <h2 className="font-display" style={{ fontSize: 30, lineHeight: 1.15, margin: '0 0 12px' }}>
                Menjaga Aroma Kopi Bubuk di Rumah
              </h2>
              <p style={{ fontSize: 14, lineHeight: 1.6, color: 'var(--muted-slate)', margin: '0 0 10px' }}>
                Simpan kemasan di tempat sejuk dan kering, jauh dari sinar matahari langsung agar
                aroma kopi tidak cepat memudar.
              </p>
              <p style={{ fontSize: 14, lineHeight: 1.6, color: 'var(--muted-slate)', margin: '0 0 18px' }}>
                Tutup klip kemasan atau gunakan{' '}
                <Link
                  to="/product/toples-calanande-680ml"
                  style={{ color: 'var(--accent-forest)', fontWeight: 600, textDecoration: 'underline' }}
                >
                  Toples Calanande 680ml (Rp 60.000)
                </Link>{' '}
                yang kedap udara setiap selesai menyeduh.
              </p>
              <div style={{ marginBottom: 14 }}>
                <Link
                  to="/shop"
                  className="btn-forest"
                  style={{ height: 38, padding: '0 16px', fontSize: 12.5, marginBottom: 14 }}
                >
                  <span>Belanja Kopi &amp; Filter V60</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
              <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 8 }}>
                Tanya saran seduh atau pesan kopi:
              </div>
              <ChannelChips variant="light" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
