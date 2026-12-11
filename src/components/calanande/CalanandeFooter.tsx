'use client';

import { CALANANDE_CONFIG } from '@/config/calanande';
import { Link } from '@/i18n/navigation';
import { cn } from '@/lib/cn';
import { useStorefrontStore } from '@/stores';

import { InstagramIcon, TikTokIcon, WhatsAppIcon } from './BrandIcons';

export function CalanandeFooter({ isHome = false }: { isHome?: boolean }) {
  const openGeneralWhatsApp = useStorefrontStore((s) => s.openGeneralWhatsApp);

  return (
    <footer>
      {isHome && (
        <div className="bg-primary text-primary-foreground hidden px-6 pt-14 pb-9 lg:block">
          <div className="container-page px-0">
            <div className="grid grid-cols-[1.55fr_1fr_1fr_1fr_0.9fr] gap-8 pb-9">
              <div>
                <div className="mb-3.5 flex items-center gap-2.5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={CALANANDE_CONFIG.logoUrl}
                    alt="Calanande"
                    className="size-10 rounded-full object-cover"
                  />
                  <div>
                    <div className="text-primary-foreground text-sm font-bold tracking-[0.08em]">
                      {CALANANDE_CONFIG.brandName}
                    </div>
                    <div className="text-footer-muted text-[10px] tracking-[0.08em] uppercase">
                      {CALANANDE_CONFIG.brandTag}
                    </div>
                  </div>
                </div>
                <p className="text-footer-light max-w-[320px] text-[12.5px] leading-relaxed">
                  Dari biji ke cangkir, penuh cerita. Edukasi kopi, tips seduh rumahan, dan rasa
                  otentik untuk penikmat kopi Indonesia.
                </p>
              </div>

              <div>
                <h3 className="text-primary-foreground mb-3 text-[13px] font-bold">
                  Produk &amp; Harga
                </h3>
                <ul className="flex flex-col gap-2 text-[12.5px]">
                  <li>
                    <Link
                      href="/product/calanande-100-robusta-200g"
                      className="text-footer-light hover:text-primary-foreground hover:underline"
                    >
                      100% Robusta (200g)
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/product/tumbler-calanande-500ml"
                      className="text-footer-light hover:text-primary-foreground hover:underline"
                    >
                      Tumbler 500ml · Rp 47.000
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/product/mug-calanande-200ml"
                      className="text-footer-light hover:text-primary-foreground hover:underline"
                    >
                      Mug Calanande 200ml
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/product/paper-filter-v60-01"
                      className="text-footer-light hover:text-primary-foreground hover:underline"
                    >
                      Paper Filter V60 01 · Rp 22.500
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/product/paper-filter-v60-02"
                      className="text-footer-light hover:text-primary-foreground hover:underline"
                    >
                      Paper Filter V60 02 · Rp 25.000
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/product/toples-calanande-680ml"
                      className="text-footer-light hover:text-primary-foreground hover:underline"
                    >
                      Toples 680ml · Rp 60.000
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-primary-foreground mb-3 text-[13px] font-bold">
                  Stay in Touch
                </h3>
                <ul className="flex flex-col gap-2 text-[12.5px]">
                  <li>
                    <a
                      href={CALANANDE_CONFIG.channels.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-footer-light hover:text-primary-foreground inline-flex items-center gap-2 hover:underline"
                    >
                      <InstagramIcon size={15} />
                      <span>Instagram @{CALANANDE_CONFIG.channels.instagramHandle}</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={CALANANDE_CONFIG.channels.tiktokUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-footer-light hover:text-primary-foreground inline-flex items-center gap-2 hover:underline"
                    >
                      <TikTokIcon size={15} />
                      <span>TikTok @{CALANANDE_CONFIG.channels.tiktokHandle}</span>
                    </a>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => openGeneralWhatsApp()}
                      className="text-footer-light hover:text-primary-foreground inline-flex items-center gap-2 border-none bg-transparent p-0 text-left hover:underline"
                    >
                      <WhatsAppIcon size={15} />
                      <span>WhatsApp Resmi</span>
                    </button>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-primary-foreground mb-3 text-[13px] font-bold">Information</h3>
                <ul className="flex flex-col gap-2 text-[12.5px]">
                  <li>
                    <Link
                      href="/story"
                      className="text-footer-light hover:text-primary-foreground hover:underline"
                    >
                      Halal {CALANANDE_CONFIG.halalId}
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/guide"
                      className="text-footer-light hover:text-primary-foreground hover:underline"
                    >
                      Edukasi &amp; Tips Seduh
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/contact"
                      className="text-footer-light hover:text-primary-foreground hover:underline"
                    >
                      Bisnis {CALANANDE_CONFIG.channels.businessHandle}
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/contact"
                      className="text-footer-light hover:text-primary-foreground hover:underline"
                    >
                      Hubungi Kami via WhatsApp
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-primary-foreground mb-3 text-[13px] font-bold">
                  Belanja &amp; Akun
                </h3>
                <ul className="flex flex-col gap-2 text-[12.5px]">
                  <li>
                    <Link
                      href="/shop"
                      className="text-footer-light hover:text-primary-foreground hover:underline"
                    >
                      Katalog Produk
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/cart"
                      className="text-footer-light hover:text-primary-foreground hover:underline"
                    >
                      Keranjang Belanja
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/login"
                      className="text-footer-light hover:text-primary-foreground hover:underline"
                    >
                      Masuk Akun
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            <div className="bg-primary-foreground/15 mb-4.5 h-px" />
            <div className="text-footer-muted flex flex-wrap items-center justify-between gap-4 text-[11.5px]">
              <span>© 2026 Calanande Specialty Coffee · Halal {CALANANDE_CONFIG.halalId}</span>
              <span>
                IG @{CALANANDE_CONFIG.channels.instagramHandle} · TikTok @
                {CALANANDE_CONFIG.channels.tiktokHandle}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Compact bar shown on inner pages desktop + always on tablet & mobile */}
      <div
        className={cn(
          'bg-forest-deep text-primary-foreground px-5 py-6 sm:px-6 sm:py-8',
          isHome && 'lg:hidden',
        )}
      >
        <div className="container-page flex flex-col items-start justify-between gap-2 px-0 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
          <div className="text-xs font-bold tracking-[0.08em]">CALANANDE · SPECIALTY COFFEE</div>
          <div className="text-footer-muted flex flex-wrap items-center gap-2.5 text-xs">
            <Link href="/shop" className="hover:text-primary-foreground">
              Shop
            </Link>
            <span>·</span>
            <Link href="/story" className="hover:text-primary-foreground">
              Our Story
            </Link>
            <span>·</span>
            <Link href="/guide" className="hover:text-primary-foreground">
              Coffee Guide
            </Link>
            <span>·</span>
            <Link href="/contact" className="hover:text-primary-foreground">
              Contact
            </Link>
            <span>·</span>
            <span>Halal {CALANANDE_CONFIG.halalId}</span>
          </div>
          <div className="text-footer-muted text-[11.5px]">
            © 2026 Calanande · IG @{CALANANDE_CONFIG.channels.instagramHandle} · TikTok @
            {CALANANDE_CONFIG.channels.tiktokHandle}
          </div>
        </div>
      </div>
    </footer>
  );
}
CalanandeFooter.displayName = 'CalanandeFooter';
