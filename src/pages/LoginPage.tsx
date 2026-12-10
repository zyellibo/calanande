import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Eye, EyeOff, MessageCircle } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { GoogleIcon } from '../components/Icons';
import './InnerPages.css';

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { login, quickDemoLogin, showToast } = useStore();
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = login(identifier, password);
    if (!res.ok) {
      setError(res.error || 'Gagal masuk.');
      return;
    }
    navigate('/cart');
  };

  return (
    <div>
      {/* Mobile Header matching Board 19 */}
      <section className="page-band-stone only-mobile" style={{ padding: '24px 16px' }}>
        <h1 className="font-display" style={{ fontSize: 32, margin: '0 0 6px' }}>
          Masuk Akun
        </h1>
        <p style={{ margin: 0, fontSize: 13, color: 'var(--muted-slate)' }}>
          Masuk untuk lihat keranjang &amp; lacak pesanan Anda.
        </p>
      </section>

      <section className="page-band-ivory">
        <div className="container">
          <div className="auth-split">
            <div className="desktop-tablet">
              <h1 className="font-display" style={{ fontSize: 44, margin: '0 0 12px', lineHeight: 1.1 }}>
                Masuk ke akun Calanande.
              </h1>
              <p className="page-hero-sub" style={{ marginBottom: 26 }}>
                Masuk untuk mengakses alamat tersimpan, melacak status pengiriman, dan mengulang
                pesanan kopi Anda.
              </p>

              <div className="auth-visual-stage">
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
            </div>

            <div className="form-card">
              <div style={{ marginBottom: 20 }}>
                <h2 className="font-display" style={{ fontSize: 28, margin: '0 0 4px' }}>
                  Masuk
                </h2>
                <p style={{ margin: 0, fontSize: 13, color: 'var(--muted-slate)' }}>
                  Gunakan email atau nomor WhatsApp yang terdaftar.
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
                    placeholder="nama@email.com atau 0812xxxx"
                  />
                </div>

                <div className="form-field">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <label htmlFor="login-pass" className="form-label">
                      Kata Sandi
                    </label>
                    <button
                      type="button"
                      onClick={() =>
                        showToast('Link reset kata sandi dikirim ke email/WhatsApp Anda.')
                      }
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
                      placeholder="••••••••••"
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

              <div className="or-divider">atau lanjut dengan</div>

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

              <p style={{ textAlign: 'center', fontSize: 12.5, color: 'var(--muted-slate)', margin: 0 }}>
                Belum punya akun Calanande?{' '}
                <Link
                  to="/register"
                  style={{ color: 'var(--accent-forest)', fontWeight: 700, textDecoration: 'underline' }}
                >
                  Daftar sekarang
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
