import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Coffee,
  Eye,
  EyeOff,
  MapPin,
  MessageCircle,
  ShoppingBag,
  Truck,
  User,
} from 'lucide-react';
import { useStore } from '../context/useStore';
import { GoogleIcon } from '../components/Icons';
import './InnerPages.css';

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { user, login, quickDemoLogin, showToast, setAccountModalOpen } = useStore();
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const res = login(identifier, password);
    if (!res.ok) {
      setError(res.error || 'Gagal masuk.');
      return;
    }
    navigate('/cart');
  };

  const handleForgotPassword = () => {
    const cleanId = identifier.trim();
    if (!cleanId) {
      setError('Masukkan email atau nomor WhatsApp Anda terlebih dahulu untuk reset kata sandi.');
      return;
    }
    setError('');
    showToast(`Link reset kata sandi dikirim ke ${cleanId}.`);
  };

  const benefits = [
    {
      icon: <MapPin size={16} />,
      title: 'Alamat otomatis saat checkout',
      desc: 'Simpan detail penerima dan alamat pengiriman untuk transaksi berikutnya.',
    },
    {
      icon: <Truck size={16} />,
      title: 'Pantau status & riwayat pesanan',
      desc: 'Cek nomor pesanan, metode bayar, dan konfirmasi ulang via WhatsApp.',
    },
    {
      icon: <Coffee size={16} />,
      title: 'Preferensi sangrai & pesan ulang',
      desc: 'Simpan level sangrai favorit dan ulangi pesanan lama dalam satu klik.',
    },
  ];

  return (
    <div>
      {/* Mobile Header */}
      <section className="page-band-stone only-mobile" style={{ padding: '24px 16px' }}>
        <h1 className="font-display" style={{ fontSize: 32, margin: '0 0 6px' }}>
          Masuk Akun
        </h1>
        <p style={{ margin: 0, fontSize: 13, color: 'var(--muted-slate)' }}>
          Masuk langsung untuk simpan alamat &amp; lacak pesanan Anda.
        </p>
      </section>

      <section className="page-band-ivory">
        <div className="container">
          <div className="auth-split">
            <div className="desktop-tablet">
              <h1 className="font-display" style={{ fontSize: 44, margin: '0 0 12px', lineHeight: 1.1 }}>
                Masuk ke akun Calanande.
              </h1>
              <p className="page-hero-sub" style={{ marginBottom: 24 }}>
                Akses alamat tersimpan, lacak status pengiriman, dan ulangi pesanan kopi favorit
                Anda—langsung masuk tanpa formulir pendaftaran terpisah.
              </p>

              <div className="auth-visual-stage" style={{ marginBottom: 18 }}>
                <img
                  src="/assets/images/8caceca8470e00d062098cc6.jpg"
                  alt="Calanande 100% Robusta"
                />
                <div className="auth-floating-notice">
                  <CheckCircle2 size={20} color="var(--accent-forest)" />
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-ink)' }}>
                      Pesanan #CLN-1042 · Siap dikirim
                    </div>
                    <div style={{ fontSize: 11.5, color: 'var(--muted-slate)' }}>
                      Toples 680ml + Tumbler 500ml · Lacak otomatis
                    </div>
                  </div>
                </div>
              </div>

              <div className="benefit-list-card">
                {benefits.map((b) => (
                  <div key={b.title} className="benefit-row">
                    <div className="benefit-icon-box">{b.icon}</div>
                    <div>
                      <div style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--text-ink)' }}>
                        {b.title}
                      </div>
                      <div style={{ fontSize: 12.5, color: 'var(--muted-slate)' }}>{b.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="form-card">
              {user ? (
                <div style={{ textAlign: 'center', padding: '12px 4px' }}>
                  <div
                    style={{
                      width: 56,
                      height: 56,
                      borderRadius: 999,
                      backgroundColor: 'var(--accent-soft-sage)',
                      border: '1px solid var(--border-sage)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      margin: '0 auto 14px',
                      color: 'var(--accent-forest)',
                    }}
                  >
                    <User size={24} />
                  </div>
                  <h2 className="font-display" style={{ fontSize: 28, margin: '0 0 6px' }}>
                    Sudah Masuk sebagai {user.name}
                  </h2>
                  <p style={{ margin: '0 0 22px', fontSize: 13.5, color: 'var(--muted-slate)' }}>
                    {user.email} · {user.whatsapp}
                  </p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    <button
                      type="button"
                      className="btn-forest"
                      style={{ width: '100%', height: 46, fontSize: 14 }}
                      onClick={() => setAccountModalOpen(true)}
                    >
                      <User size={16} />
                      <span>Kelola Alamat &amp; Lacak Pesanan</span>
                    </button>
                    <Link
                      to="/cart"
                      className="btn-pill-outline"
                      style={{ width: '100%', height: 44, fontSize: 13.5 }}
                    >
                      <ShoppingBag size={16} color="var(--accent-forest)" />
                      <span>Buka Keranjang Belanja</span>
                    </Link>
                  </div>
                </div>
              ) : (
                <>
                  <div style={{ marginBottom: 20 }}>
                    <h2 className="font-display" style={{ fontSize: 28, margin: '0 0 4px' }}>
                      Masuk
                    </h2>
                    <p style={{ margin: 0, fontSize: 13, color: 'var(--muted-slate)' }}>
                      Masukkan email atau nomor WhatsApp Anda untuk langsung masuk.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit}>
                    <div className="form-field">
                      <label htmlFor="login-id" className="form-label">
                        Email atau Nomor WhatsApp
                      </label>
                      <input
                        id="login-id"
                        type="text"
                        className="form-input"
                        value={identifier}
                        onChange={(e) => setIdentifier(e.target.value)}
                        placeholder="nama@email.com atau 0812xxxxxxxx"
                      />
                    </div>

                    <div className="form-field">
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <label htmlFor="login-pass" className="form-label">
                          Kata Sandi
                        </label>
                        <button
                          type="button"
                          onClick={handleForgotPassword}
                          style={{
                            background: 'none',
                            border: 'none',
                            padding: 0,
                            fontSize: 12,
                            fontWeight: 600,
                            color: 'var(--accent-forest)',
                          }}
                        >
                          Lupa kata sandi?
                        </button>
                      </div>
                      <div style={{ position: 'relative' }}>
                        <input
                          id="login-pass"
                          type={showPass ? 'text' : 'password'}
                          className="form-input"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="Minimal 6 karakter"
                          style={{ paddingRight: 40 }}
                        />
                        <button
                          type="button"
                          onClick={() => setShowPass((v) => !v)}
                          aria-label="Tampilkan atau sembunyikan kata sandi"
                          style={{
                            position: 'absolute',
                            right: 10,
                            top: '50%',
                            transform: 'translateY(-50%)',
                            background: 'none',
                            border: 'none',
                            color: 'var(--muted-slate)',
                            display: 'inline-flex',
                          }}
                        >
                          {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                        </button>
                      </div>
                    </div>

                    {error && (
                      <p style={{ color: '#b42318', fontSize: 12.5, margin: '0 0 12px' }}>{error}</p>
                    )}

                    <button
                      type="submit"
                      className="btn-forest"
                      style={{ width: '100%', height: 48, fontSize: 14 }}
                    >
                      <span>Masuk ke Akun</span>
                      <ArrowRight size={16} />
                    </button>
                  </form>

                  <div className="or-divider">atau masuk instan dengan</div>

                  <div className="quick-auth-row">
                    <button
                      type="button"
                      className="quick-auth-btn"
                      onClick={() => {
                        quickDemoLogin('Google');
                        navigate('/cart');
                      }}
                    >
                      <GoogleIcon size={16} />
                      <span>Google</span>
                    </button>
                    <button
                      type="button"
                      className="quick-auth-btn"
                      onClick={() => {
                        quickDemoLogin('WhatsApp OTP');
                        navigate('/cart');
                      }}
                    >
                      <MessageCircle size={16} color="var(--accent-forest)" />
                      <span>WhatsApp OTP</span>
                    </button>
                  </div>

                  <p
                    style={{
                      textAlign: 'center',
                      fontSize: 12,
                      color: 'var(--muted-slate)',
                      margin: 0,
                      lineHeight: 1.5,
                    }}
                  >
                    Anda juga dapat langsung berbelanja di{' '}
                    <Link
                      to="/cart"
                      style={{ color: 'var(--accent-forest)', fontWeight: 700, textDecoration: 'underline' }}
                    >
                      Keranjang Belanja
                    </Link>{' '}
                    tanpa harus masuk terlebih dahulu.
                  </p>
                </>
              )}
            </div>
          </div>

          <div className="only-mobile" style={{ marginTop: 20 }}>
            <div className="benefit-list-card">
              {benefits.map((b) => (
                <div key={`m-${b.title}`} className="benefit-row">
                  <div className="benefit-icon-box">{b.icon}</div>
                  <div>
                    <div style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--text-ink)' }}>
                      {b.title}
                    </div>
                    <div style={{ fontSize: 12.5, color: 'var(--muted-slate)' }}>{b.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
