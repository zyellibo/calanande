import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { LogIn, Menu, Search, ShoppingBag, User } from 'lucide-react';
import { useStore } from '../context/useStore';
import { WhatsAppIcon } from './Icons';
import './Navbar.css';

export const Navbar: React.FC = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const {
    cartCount,
    user,
    setMobileMenuOpen,
    setSearchOpen,
    setAccountModalOpen,
    openGeneralWhatsApp,
  } = useStore();

  const isHome = pathname === '/';

  const navItems = [
    { to: '/', label: 'Home', tabletLabel: 'Home' },
    { to: '/shop', label: 'Shop', tabletLabel: 'Shop' },
    { to: '/story', label: 'Our Story', tabletLabel: 'Story' },
    { to: '/guide', label: 'Coffee Guide', tabletLabel: 'Guide' },
    { to: '/contact', label: 'Contact', tabletLabel: 'Contact' },
  ];

  const isActive = (to: string) => {
    if (to === '/') return pathname === '/';
    if (to === '/shop') return pathname.startsWith('/shop') || pathname.startsWith('/product');
    return pathname.startsWith(to);
  };

  return (
    <header className="site-nav">
      <div className="site-nav__inner">
        <Link to="/" className="nav-brand" aria-label="Calanande Specialty Coffee Home">
          <img
            src="/assets/images/c030781a8b6a17624db8db52.png"
            alt="Logo Calanande"
            className="nav-brand__logo"
          />
          <div className="nav-brand__wordmark">
            <span className="nav-brand__name">CALANANDE</span>
            <span className="nav-brand__tag">Specialty Coffee</span>
          </div>
        </Link>

        <nav className="nav-links" aria-label="Navigasi utama">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={`nav-link ${isActive(item.to) ? 'nav-link--active' : ''}`}
            >
              <span className="nav-desktop-label">{item.label}</span>
              <span className="nav-tablet-label">{item.tabletLabel}</span>
            </Link>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="nav-search-btn"
            onClick={() => setSearchOpen(true)}
            aria-label="Cari produk"
            title="Cari produk"
          >
            <Search size={16} />
          </button>

          <Link to="/cart" className="nav-cart-pill" aria-label={`Keranjang (${cartCount} produk)`}>
            <ShoppingBag size={15} />
            <span className="nav-cart-count">{cartCount}</span>
          </Link>

          {user ? (
            <button
              type="button"
              className="nav-user-pill"
              onClick={() => setAccountModalOpen(true)}
              title="Kelola Profil & Lacak Pesanan"
            >
              <User size={14} />
              <span>{user.name.split(' ')[0]}</span>
            </button>
          ) : (
            <Link to="/login" className="nav-btn-masuk">
              <LogIn size={13} />
              <span>Masuk</span>
            </Link>
          )}

          <button
            type="button"
            className={`nav-wa-btn ${!isHome ? 'nav-wa-btn--outline' : ''}`}
            onClick={() => openGeneralWhatsApp()}
          >
            {isHome && <WhatsAppIcon size={15} />}
            <span className="nav-wa-btn__long">Pesan WhatsApp</span>
            <span className="nav-wa-btn__short">WhatsApp</span>
            {!isHome && <WhatsAppIcon size={15} />}
          </button>
        </div>

        {/* Mobile Actions */}
        <div className="nav-mobile-only">
          <button
            type="button"
            className="m-nav-icon-btn"
            onClick={() => setSearchOpen(true)}
            aria-label="Cari produk"
          >
            <Search size={19} />
          </button>

          <button
            type="button"
            className="m-nav-icon-btn"
            onClick={() => navigate('/cart')}
            aria-label={`Keranjang belanja (${cartCount})`}
          >
            <ShoppingBag size={19} />
            <span className="m-nav-cart-dot">{cartCount}</span>
          </button>

          <button
            type="button"
            className="m-nav-icon-btn"
            onClick={() => (user ? setAccountModalOpen(true) : navigate('/login'))}
            aria-label={user ? 'Akun Saya' : 'Masuk Akun'}
          >
            <User size={19} color={user ? 'var(--accent-forest)' : undefined} />
            {user && (
              <span
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  top: 2,
                  right: 2,
                  width: 7,
                  height: 7,
                  borderRadius: 999,
                  backgroundColor: 'var(--wa-green)',
                  border: '1.5px solid var(--bg-ivory)',
                }}
              />
            )}
          </button>

          <button
            type="button"
            className="m-nav-icon-btn"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Buka menu navigasi"
          >
            <Menu size={22} />
          </button>
        </div>
      </div>
    </header>
  );
};
