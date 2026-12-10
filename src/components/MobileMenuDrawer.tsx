import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ChevronRight, LogIn, MessageCircle, ShoppingBag, User, UserPlus, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const MobileMenuDrawer: React.FC = () => {
  const {
    mobileMenuOpen,
    setMobileMenuOpen,
    cartCount,
    user,
    setAccountModalOpen,
    openGeneralWhatsApp,
  } = useStore();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  if (!mobileMenuOpen) return null;

  const go = (to: string) => {
    setMobileMenuOpen(false);
    navigate(to);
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
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1300,
        backgroundColor: 'var(--bg-ivory)',
        display: 'flex',
        flexDirection: 'column',
        overflowY: 'auto',
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Menu Navigasi Mobile"
    >
      {/* Header matching Board 22 */}
      <div
        style={{
          height: 64,
          padding: '0 20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: '1px solid var(--border-hairline)',
          flexShrink: 0,
        }}
      >
        <button
          type="button"
          onClick={() => go('/')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            background: 'none',
            border: 'none',
            padding: 0,
          }}
        >
          <img
            src="/assets/images/c030781a8b6a17624db8db52.png"
            alt="Logo Calanande"
            style={{ width: 34, height: 34, borderRadius: 999 }}
          />
          <span
            style={{
              fontSize: 14,
              fontWeight: 700,
              letterSpacing: '0.08em',
              color: 'var(--accent-forest)',
            }}
          >
            CALANANDE
          </span>
        </button>

        <button
          type="button"
          onClick={() => setMobileMenuOpen(false)}
          aria-label="Tutup menu"
          style={{
            width: 36,
            height: 36,
            borderRadius: 999,
            backgroundColor: 'var(--surface-stone)',
            border: '1px solid var(--border-hairline)',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--text-ink)',
          }}
        >
          <X size={18} />
        </button>
      </div>

      {/* Menu Body matching Board 22 */}
      <div style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 16 }}>
        {/* Account Access Card */}
        <div
          style={{
            backgroundColor: 'var(--surface-stone)',
            borderRadius: 16,
            padding: 16,
            border: '1px solid var(--border-hairline)',
          }}
        >
          {user ? (
            <>
              <div className="font-display" style={{ fontSize: 20, color: 'var(--text-ink)' }}>
                Halo, {user.name}
              </div>
              <p style={{ margin: '4px 0 12px', fontSize: 12, color: 'var(--muted-slate)' }}>
                {user.email} · {user.whatsapp}
              </p>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setAccountModalOpen(true);
                }}
                className="btn-forest"
                style={{ width: '100%', height: 42, borderRadius: 10, fontSize: 13 }}
              >
                <User size={15} />
                <span>Lihat Alamat & Lacak Pesanan</span>
              </button>
            </>
          ) : (
            <>
              <div className="font-display" style={{ fontSize: 21, color: 'var(--text-ink)' }}>
                Akses Akun Calanande
              </div>
              <p style={{ margin: '4px 0 14px', fontSize: 12, color: 'var(--muted-slate)' }}>
                Masuk untuk lihat pesanan atau daftar akun baru.
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                <button
                  type="button"
                  onClick={() => go('/login')}
                  style={{
                    height: 42,
                    borderRadius: 10,
                    backgroundColor: 'var(--raised-white)',
                    border: '1px solid var(--border-hairline)',
                    color: 'var(--text-ink)',
                    fontWeight: 600,
                    fontSize: 13,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 6,
                  }}
                >
                  <LogIn size={15} />
                  <span>Masuk</span>
                </button>
                <button
                  type="button"
                  onClick={() => go('/register')}
                  style={{
                    height: 42,
                    borderRadius: 10,
                    backgroundColor: 'var(--accent-forest)',
                    border: '1px solid var(--accent-forest)',
                    color: 'var(--bg-ivory)',
                    fontWeight: 600,
                    fontSize: 13,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 6,
                  }}
                >
                  <UserPlus size={15} />
                  <span>Daftar Akun</span>
                </button>
              </div>
            </>
          )}
        </div>

        {/* Cart Quick Link */}
        <button
          type="button"
          onClick={() => go('/cart')}
          style={{
            height: 51,
            padding: '0 16px',
            borderRadius: 12,
            backgroundColor: 'var(--raised-white)',
            border: '1px solid var(--border-hairline)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              fontSize: 14,
              fontWeight: 600,
              color: 'var(--text-ink)',
            }}
          >
            <ShoppingBag size={18} />
            <span>Keranjang Belanja</span>
          </span>
          <span
            style={{
              backgroundColor: 'var(--accent-forest)',
              color: 'var(--bg-ivory)',
              fontSize: 11,
              fontWeight: 700,
              padding: '4px 10px',
              borderRadius: 999,
            }}
          >
            {cartCount} produk
          </span>
        </button>

        {/* Menu Links */}
        <div>
          {links.map((l) => {
            const active =
              l.to === '/' ? pathname === '/' : pathname.startsWith(l.to);
            return (
              <button
                key={l.to}
                type="button"
                onClick={() => go(l.to)}
                style={{
                  width: '100%',
                  height: 50,
                  background: 'none',
                  border: 'none',
                  borderBottom: '1px solid var(--border-hairline)',
                  padding: '0 4px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  fontSize: 15,
                  fontWeight: active ? 700 : 500,
                  color: active ? 'var(--accent-forest)' : 'var(--text-ink)',
                }}
              >
                <span>{l.label}</span>
                <ChevronRight size={16} color="var(--muted-slate)" />
              </button>
            );
          })}
        </div>

        {/* M Menu WA */}
        <button
          type="button"
          onClick={() => {
            setMobileMenuOpen(false);
            openGeneralWhatsApp();
          }}
          style={{
            height: 46,
            borderRadius: 999,
            backgroundColor: 'var(--raised-white)',
            border: '1px solid var(--border-hairline)',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
            fontSize: 14,
            fontWeight: 600,
            color: 'var(--text-ink)',
          }}
        >
          <MessageCircle size={16} />
          <span>Pesan via WhatsApp</span>
        </button>
      </div>
    </div>
  );
};
