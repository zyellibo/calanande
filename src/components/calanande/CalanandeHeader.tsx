'use client';

import { LogIn, Menu, Search, ShoppingBag, User } from 'lucide-react';
import { useTranslations } from 'next-intl';

import { CALANANDE_CONFIG } from '@/config/calanande';
import { LanguageSwitcher } from '@/components/shared/LanguageSwitcher';
import { useHydrated } from '@/hooks/use-hydrated';
import { Link, usePathname, useRouter } from '@/i18n/navigation';
import { cn } from '@/lib/cn';
import { useStorefrontStore } from '@/stores';

import { WhatsAppIcon } from './BrandIcons';

export function CalanandeHeader() {
  const t = useTranslations('navigation');
  const pathname = usePathname();
  const router = useRouter();
  const hydrated = useHydrated();

  const cart = useStorefrontStore((s) => s.cart);
  const user = useStorefrontStore((s) => s.user);
  const setMobileMenuOpen = useStorefrontStore((s) => s.setMobileMenuOpen);
  const setSearchOpen = useStorefrontStore((s) => s.setSearchOpen);
  const setAccountModalOpen = useStorefrontStore((s) => s.setAccountModalOpen);
  const openGeneralWhatsApp = useStorefrontStore((s) => s.openGeneralWhatsApp);

  const cartCount = hydrated ? cart.reduce((acc, item) => acc + item.qty, 0) : 2;
  const activeUser = hydrated ? user : null;
  const isHome = pathname === '/';

  const navItems = [
    { to: '/', label: t('home'), tabletLabel: t('home') },
    { to: '/shop', label: t('shop'), tabletLabel: t('shop') },
    { to: '/story', label: t('story'), tabletLabel: 'Story' },
    { to: '/guide', label: t('guide'), tabletLabel: 'Guide' },
    { to: '/contact', label: t('contact'), tabletLabel: t('contact') },
  ];

  const isActive = (to: string) => {
    if (to === '/') return pathname === '/';
    if (to === '/shop') return pathname.startsWith('/shop') || pathname.startsWith('/product');
    return pathname.startsWith(to);
  };

  return (
    <header className="bg-background/92 border-border sticky top-0 z-[900] border-b backdrop-blur-md">
      <div className="container-page flex h-[62px] items-center justify-between gap-3 sm:h-[70px] lg:h-[76px] lg:gap-5">
        <Link
          href="/"
          className="inline-flex shrink-0 items-center gap-3"
          aria-label="Calanande Specialty Coffee Home"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={CALANANDE_CONFIG.logoUrl}
            alt="Logo Calanande"
            className="border-border size-[34px] rounded-full border object-cover sm:size-[38px] lg:size-[42px]"
          />
          <div className="flex flex-col leading-[1.1]">
            <span className="text-primary text-sm font-bold tracking-[0.08em] lg:text-[15px]">
              {CALANANDE_CONFIG.brandName}
            </span>
            <span className="text-foreground-muted mt-0.5 hidden text-[10px] font-medium tracking-[0.09em] uppercase lg:block">
              {CALANANDE_CONFIG.brandTag}
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-4 sm:flex lg:gap-6" aria-label="Navigasi utama">
          {navItems.map((item) => (
            <Link
              key={item.to}
              href={item.to}
              className={cn(
                'relative py-1.5 text-[13px] whitespace-nowrap transition-colors lg:text-sm',
                isActive(item.to)
                  ? 'text-primary after:bg-primary font-semibold after:absolute after:right-0 after:bottom-0 after:left-0 after:h-0.5 after:rounded-full'
                  : 'text-foreground-muted hover:text-primary font-medium',
              )}
            >
              <span className="hidden lg:inline">{item.label}</span>
              <span className="lg:hidden">{item.tabletLabel}</span>
            </Link>
          ))}
        </nav>

        <div className="hidden shrink-0 items-center gap-2 sm:flex">
          <LanguageSwitcher className="hidden xl:flex" />

          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label={t('search')}
            title={t('search')}
            className="border-border bg-card text-foreground hover:border-primary inline-flex size-[34px] items-center justify-center rounded-lg border transition-colors lg:size-[38px]"
          >
            <Search size={16} />
          </button>

          <Link
            href="/cart"
            className="border-border bg-card text-foreground hover:border-primary inline-flex h-[34px] items-center gap-1.5 rounded-full border pr-2.5 pl-3 transition-colors lg:h-[38px]"
            aria-label={`${t('cart')} (${cartCount})`}
          >
            <ShoppingBag size={15} />
            <span className="bg-primary text-primary-foreground inline-flex h-[18px] min-w-[19px] items-center justify-center rounded-full px-1.5 text-[11px] font-bold">
              {cartCount}
            </span>
          </Link>

          {activeUser ? (
            <button
              type="button"
              onClick={() => setAccountModalOpen(true)}
              title="Kelola Profil & Lacak Pesanan"
              className="border-border-sage bg-sage text-primary inline-flex h-[34px] items-center gap-1.5 rounded-full border px-3 text-xs font-semibold lg:h-[38px] lg:px-3.5 lg:text-[13px]"
            >
              <User size={14} />
              <span>{activeUser.name.split(' ')[0]}</span>
            </button>
          ) : (
            <Link
              href="/login"
              className="border-border-sage bg-sage text-primary hover:border-primary inline-flex h-[34px] items-center gap-1.5 rounded-full border px-3 text-xs font-semibold transition-colors lg:h-[38px] lg:px-3.5 lg:text-[13px]"
            >
              <LogIn size={13} />
              <span>{t('signIn')}</span>
            </Link>
          )}

          <button
            type="button"
            onClick={() => openGeneralWhatsApp()}
            className={cn(
              'inline-flex h-[34px] items-center gap-2 border px-3 text-xs font-semibold transition-colors lg:h-[37px] lg:px-3.5 lg:text-[13px]',
              isHome
                ? 'bg-primary text-primary-foreground border-primary hover:bg-primary-hover rounded-lg'
                : 'border-border bg-card text-foreground hover:border-primary hover:bg-background rounded-full font-medium',
            )}
          >
            {isHome && <WhatsAppIcon size={15} />}
            <span className="hidden lg:inline">{t('getStarted')}</span>
            <span className="lg:hidden">WhatsApp</span>
            {!isHome && <WhatsAppIcon size={15} />}
          </button>
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-3.5 sm:hidden">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label={t('search')}
            className="text-foreground relative inline-flex items-center justify-center border-none bg-transparent p-1"
          >
            <Search size={19} />
          </button>

          <button
            type="button"
            onClick={() => router.push('/cart')}
            aria-label={`${t('cart')} (${cartCount})`}
            className="text-foreground relative inline-flex items-center justify-center border-none bg-transparent p-1"
          >
            <ShoppingBag size={19} />
            <span className="bg-primary text-primary-foreground absolute -top-0.5 -right-1 inline-flex h-[15px] min-w-[15px] items-center justify-center rounded-full px-1 text-[10px] font-bold">
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => (activeUser ? setAccountModalOpen(true) : router.push('/login'))}
            aria-label={activeUser ? 'Akun Saya' : t('signIn')}
            className="text-foreground relative inline-flex items-center justify-center border-none bg-transparent p-1"
          >
            <User size={19} className={activeUser ? 'text-primary' : undefined} />
            {activeUser && (
              <span
                aria-hidden="true"
                className="bg-wa border-background absolute top-0.5 right-0.5 size-[7px] rounded-full border"
              />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label={t('openMenu')}
            className="text-foreground relative inline-flex items-center justify-center border-none bg-transparent p-1"
          >
            <Menu size={22} />
          </button>
        </div>
      </div>
    </header>
  );
}
CalanandeHeader.displayName = 'CalanandeHeader';
