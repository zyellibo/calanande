'use client';

import { ArrowRight } from 'lucide-react';
import { useState } from 'react';

import { BREW_METHODS } from '@/config/calanande';
import { Link } from '@/i18n/navigation';
import { cn } from '@/lib/cn';

import { ChannelChips } from '../ChannelChips';

export function CoffeeGuideView() {
  const [servings, setServings] = useState(1);

  return (
    <main>
      <section className="bg-surface border-border border-b py-7 sm:py-12">
        <div className="container-page">
          <h1 className="font-display text-foreground mb-3.5 max-w-[880px] text-[32px] leading-[1.1] font-medium lg:text-[46px]">
            Coffee Guide: Menyeduh Kopi Bubuk Kemasan
          </h1>
          <p className="text-foreground-muted m-0 max-w-[680px] text-[15px] leading-relaxed">
            Panduan praktis menyeduh kopi bubuk kemasan di rumah. Sesuaikan jumlah cangkir pada
            ringkasan rasio untuk mendapatkan takaran kopi dan air yang pas.
          </p>
        </div>
      </section>

      <section className="bg-background py-7 pb-10 sm:py-12 sm:pb-16">
        <div className="container-page">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {BREW_METHODS.map((m) => (
              <article
                key={m.id}
                className="bg-card border-border hover:border-primary rounded-xl border p-6.5 shadow-xs transition-all hover:-translate-y-0.5"
              >
                <h2 className="font-display text-foreground mb-2 text-[28px] leading-[1.15]">
                  {m.name}
                </h2>
                <div className="text-primary mb-3.5 text-[13px] font-semibold">{m.grind}</div>
                <div className="bg-border my-3.5 h-px" />
                <p className="text-foreground mb-2 text-[13px] font-semibold">
                  Takaran awal: {m.coffeeGrams * servings}g kopi · {m.waterMl * servings}ml air (
                  {m.temp})
                </p>
                <p className="text-foreground-muted m-0 text-[13px] leading-relaxed">{m.steps}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface border-border border-t py-7 pb-10 sm:py-12 sm:pb-16">
        <div className="container-page">
          <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-[1.44fr_1fr] lg:gap-12">
            <div className="bg-card border-border rounded-2xl border p-6.5 shadow-xs">
              <div className="mb-3.5 flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-display m-0 text-[28px]">Ringkasan Rasio &amp; Gilingan</h2>
                <div className="flex items-center gap-1.5">
                  <span className="text-foreground-muted text-xs">Porsi:</span>
                  {[1, 2, 3].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setServings(n)}
                      className={cn(
                        'h-7 rounded-full border px-2.5 text-[11.5px] transition-colors',
                        servings === n
                          ? 'bg-primary border-primary text-primary-foreground font-semibold'
                          : 'border-border bg-card text-foreground hover:border-primary font-medium',
                      )}
                    >
                      {n} Cangkir
                    </button>
                  ))}
                </div>
              </div>

              {BREW_METHODS.map((m) => (
                <div
                  key={m.id}
                  className="border-border grid grid-cols-2 items-center gap-1.5 border-t py-3 text-[13px] sm:grid-cols-[1.3fr_0.8fr_1.6fr_1fr] sm:gap-3"
                >
                  <strong className="text-foreground">{m.name}</strong>
                  <span className="text-primary font-semibold">{m.grindShort}</span>
                  <span className="text-foreground-muted">
                    1 : 15 ({m.coffeeGrams * servings}g / {m.waterMl * servings}ml)
                  </span>
                  <span className="text-foreground text-right font-semibold">{m.time}</span>
                </div>
              ))}
            </div>

            <div>
              <h2 className="font-display mb-3 text-[30px] leading-[1.15]">
                Menjaga Aroma Kopi Bubuk di Rumah
              </h2>
              <p className="text-foreground-muted mb-2.5 text-sm leading-relaxed">
                Simpan kemasan di tempat sejuk dan kering, jauh dari sinar matahari langsung agar
                aroma kopi tidak cepat memudar.
              </p>
              <p className="text-foreground-muted mb-4.5 text-sm leading-relaxed">
                Tutup klip kemasan atau gunakan{' '}
                <Link
                  href="/product/toples-calanande-680ml"
                  className="text-primary font-semibold underline"
                >
                  Toples Calanande 680ml (Rp 60.000)
                </Link>{' '}
                yang kedap udara setiap selesai menyeduh.
              </p>
              <div className="mb-3.5">
                <Link
                  href="/shop"
                  className="bg-primary text-primary-foreground border-primary hover:bg-primary-hover inline-flex h-[38px] items-center gap-2 rounded-full border px-4 text-[12.5px] font-semibold transition-colors"
                >
                  <span>Belanja Kopi &amp; Filter V60</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
              <div className="mb-2 text-[13px] font-semibold">
                Tanya saran seduh atau pesan kopi:
              </div>
              <ChannelChips variant="light" />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
CoffeeGuideView.displayName = 'CoffeeGuideView';
