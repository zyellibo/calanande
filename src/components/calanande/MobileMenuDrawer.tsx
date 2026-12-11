'use client';

import { ChevronRight, LogIn, MessageCircle, Search, ShoppingBag, User, X } from 'lucide-react';
import { useEffect } from 'react';

import { CALANANDE_CONFIG } from '@/config/calanande';
import { usePathname, useRouter } from '@/i18n/navigation';
import { cn } from '@/lib/cn';
import { useStorefrontStore } from '@/stores';

export function MobileMenuDrawer() {
  const mobileMenuOpen = useStorefrontStore((s) => s.mobileMenuOpen);
  const setMobileMenuOpen = useStorefrontStore((s) => s.setMobileMenuOpen);
  const setSearchOpen = useStorefrontStore((s) => s.setSearchOpen);
  const cart = useStorefrontStore((s) => s.cart);
  const user = useStorefrontStore((s) => s.user);
  const setAccountModalOpen = useStorefrontStore((s) => s.setAccountModalOpen);
  const openGeneralWhatsApp = useStorefrontStore((s) => s.openGeneralWhatsApp);

  const router = useRouter();
  const pathname = usePathname();
  const cartCount = cart.reduce((acc, item) => acc + item.qty, 0);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileMenuOpen]);

  if (!mobileMenuOpen) return null;

  const go = (to: string) => {
    setMobileMenuOpen(false);
    router.push(to);
  };

  const links = [
    { to: '/', label: 'Home' },
    { to: '/shop', label: 'Shop & Katalog' },
    { to: '/story', label: 'Our Story' },
    { to: '/guide', label: 'Coffee Guide' },
    { to: '/contact', label: 'Contact' },
  ];

  return (
    <div
      className="bg-background fixed inset-0 z-[1300] flex flex-col overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Menu Navigasi Mobile"
    >
      <div className="border-border flex h-16 shrink-0 items-center justify-between border-b px-5">
        <button
          type="button"
          onClick={() => go('/')}
          className="flex items-center gap-2.5 border-none bg-transparent p-0"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={CALANANDE_CONFIG.logoUrl}
            alt="Logo Calanande"
            className="size-8.5 rounded-full object-cover"
          />
          <span className="text-primary text-sm font-bold tracking-[0.08em]">CALANANDE</span>
        </button>

        <button
          type="button"
          onClick={() => setMobileMenuOpen(false)}
          aria-label="Tutup menu"
          className="bg-surface border-border text-foreground inline-flex size-9 items-center justify-center rounded-full border"
        >
          <X size={18} />
        </button>
      </div>

      <div className="flex flex-col gap-3.5 p-5">
        <div className="bg-surface border-border rounded-2xl border p-4">
          {user ? (
            <>
              <div className="font-display text-foreground text-xl">Halo, {user.name}</div>
              <p className="text-foreground-muted mt-1 mb-3 text-xs">
                {user.email} · {user.whatsapp}
              </p>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setAccountModalOpen(true);
                }}
                className="bg-primary text-primary-foreground inline-flex h-10.5 w-full items-center justify-center gap-2 rounded-lg text-[13px] font-semibold"
              >
                <User size={15} />
                <span>Lihat Alamat &amp; Lacak Pesanan</span>
              </button>
            </>
          ) : (
            <>
              <div className="font-display text-foreground text-[21px]">Akun Calanande</div>
              <p className="text-foreground-muted mt-1 mb-3.5 text-[12.5px]">
                Masuk untuk menyimpan alamat pengiriman dan memantau pesanan Anda.
              </p>
              <button
                type="button"
                onClick={() => go('/login')}
                className="bg-primary text-primary-foreground inline-flex h-10.5 w-full items-center justify-center gap-2 rounded-lg text-[13.5px] font-semibold"
              >
                <LogIn size={15} />
                <span>Masuk ke Akun</span>
              </button>
            </>
          )}
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              setSearchOpen(true);
            }}
            className="bg-card border-border text-foreground flex h-11.5 items-center justify-center gap-2 rounded-xl border px-3.5 text-[13px] font-semibold"
          >
            <Search size={16} className="text-primary" />
            <span>Cari Produk</span>
          </button>

          <button
            type="button"
            onClick={() => go('/cart')}
            className="bg-card border-border text-foreground flex h-11.5 items-center justify-center gap-2 rounded-xl border px-3.5 text-[13px] font-semibold"
          >
            <ShoppingBag size={16} className="text-primary" />
            <span>Keranjang ({cartCount})</span>
          </button>
        </div>

        <div>
          {links.map((l) => {
            const active = l.to === '/' ? pathname === '/' : pathname.startsWith(l.to);
            return (
              <button
                key={l.to}
                type="button"
                onClick={() => go(l.to)}
                className={cn(
                  'border-border flex h-12.5 w-full items-center justify-between border-b bg-transparent px-1 text-[15px]',
                  active ? 'text-primary font-bold' : 'text-foreground font-medium',
                )}
              >
                <span>{l.label}</span>
                <ChevronRight size={16} className="text-foreground-muted" />
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => {
            setMobileMenuOpen(false);
            openGeneralWhatsApp();
          }}
          className="bg-card border-border text-foreground inline-flex h-11.5 items-center justify-center gap-2 rounded-full border text-sm font-semibold"
        >
          <MessageCircle size={16} className="text-primary" />
          <span>Pesan via WhatsApp</span>
        </button>
      </div>
    </div>
  );
}
MobileMenuDrawer.displayName = 'MobileMenuDrawer';
