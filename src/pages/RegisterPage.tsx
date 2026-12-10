import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Check, Coffee, Eye, EyeOff, MapPin, MessageCircle, Truck } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { GoogleIcon } from '../components/Icons';
import './InnerPages.css';

export const RegisterPage: React.FC = () => {
  const navigate = useNavigate();
  const { register, quickDemoLogin } = useStore();
  const [name, setName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [agreed, setAgreed] = useState(true);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreed) {
      setError('Mohon setujui Syarat & Ketentuan serta Kebijakan Privasi Calanande.');
      return;
    }
    const res = register({ name, whatsapp, email, password });
    if (!res.ok) {
      setError(res.error || 'Gagal membuat akun.');
      return;
    }
    navigate('/cart');
  };

  const benefits = [
    {
      icon: <MapPin size={17} />,
      title: 'Simpan alamat pengiriman',
      desc: 'Tidak perlu menulis ulang alamat saat checkout berikutnya.',
    },
    {
      icon: <Truck size={17} />,
      title: 'Lacak status pesanan',
      desc: 'Pantau pengiriman paket kopi dan perlengkapan seduh secara langsung.',
    },
    {
      icon: <Coffee size={17} />,
      title: 'Catatan sangrai favorit',
      desc: 'Simpan preferensi gilingan dan level sangrai untuk order ulang.',
    },
  ];

  return (
    <div>
      {/* Mobile Header matching Board 21 */}
      <section className="page-band-stone only-mobile" style={{ padding: '24px 16px' }}>
        <h1 className="font-display" style={{ fontSize: 32, margin: '0 0 6px' }}>
          Daftar Akun Baru
        </h1>
        <p style={{ margin: 0, fontSize: 13, color: 'var(--muted-slate)' }}>
          Buat akun Calanande untuk simpan alamat &amp; lacak pesanan.
        </p>
      </section>

      <section className="page-band-ivory">
        <div className="container">
          <div className="auth-split">
            <div className="desktop-tablet">
              <h1 className="font-display" style={{ fontSize: 44, margin: '0 0 12px', lineHeight: 1.1 }}>
                Buat akun baru Calanande.
              </h1>
              <p className="page-hero-sub" style={{ marginBottom: 26 }}>
                Daftar dalam satu menit untuk menyimpan alamat pengiriman, memantau pesanan, dan
                checkout lebih cepat.
              </p>

              <div className="benefit-list-card">
                {benefits.map((b) => (
                  <div key={b.title} className="benefit-row">
                    <div className="benefit-icon-box">{b.icon}</div>
                    <div>
                      <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-ink)' }}>
                        {b.title}
                      </div>
                      <div style={{ fontSize: 13, color: 'var(--muted-slate)' }}>{b.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="form-card">
              <div style={{ marginBottom: 18 }}>
                <h2 className="font-display" style={{ fontSize: 28, margin: '0 0 4px' }}>
                  Daftar Akun Baru
                </h2>
                <p style={{ margin: 0, fontSize: 13, color: 'var(--muted-slate)' }}>
                  Isi data diri singkat untuk mulai berbelanja.
                </p>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="form-field">
                  <label htmlFor="reg-name" className="form-label">
                    Nama Lengkap
                  </label>
                  <input
                    id="reg-name"
                    type="text"
                    className="form-input"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="cth. Raka Pratama"
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="reg-wa" className="form-label">
                    Nomor WhatsApp
                  </label>
                  <input
                    id="reg-wa"
                    type="tel"
                    className="form-input"
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    placeholder="0812xxxxxxxx"
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="reg-email" className="form-label">
                    Email
                  </label>
                  <input
                    id="reg-email"
                    type="email"
                    className="form-input"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nama@email.com"
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="reg-pass" className="form-label">
                    Buat Kata Sandi
                  </label>
                  <div style={{ position: 'relative' }}>
                    <input
                      id="reg-pass"
                      type={showPass ? 'text' : 'password'}
                      className="form-input"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Minimal 8 karakter"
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

                <label
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 10,
                    fontSize: 12.5,
                    color: 'var(--muted-slate)',
                    marginBottom: 16,
                    cursor: 'pointer',
                  }}
                >
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={agreed}
                    onClick={() => setAgreed((a) => !a)}
                    style={{
                      width: 18,
                      height: 18,
                      borderRadius: 5,
                      border: `1.5px solid ${
                        agreed ? 'var(--accent-forest)' : 'var(--border-hairline)'
                      }`,
                      backgroundColor: agreed ? 'var(--accent-forest)' : 'var(--raised-white)',
                      color: 'var(--bg-ivory)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      marginTop: 2,
                      padding: 0,
                    }}
                  >
                    {agreed && <Check size={12} />}
                  </button>
                  <span>
                    Saya menyetujui Syarat &amp; Ketentuan serta Kebijakan Privasi Calanande.
                  </span>
                </label>

                {error && (
                  <p style={{ color: '#b42318', fontSize: 12.5, margin: '0 0 12px' }}>{error}</p>
                )}

                <button
                  type="submit"
                  className="btn-forest"
                  style={{ width: '100%', height: 48, fontSize: 14 }}
                >
                  <span>Buat Akun</span>
                  <ArrowRight size={16} />
                </button>
              </form>

              <div className="or-divider">atau daftar cepat dengan</div>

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
                Sudah punya akun Calanande?{' '}
                <Link
                  to="/login"
                  style={{ color: 'var(--accent-forest)', fontWeight: 700, textDecoration: 'underline' }}
                >
                  Masuk sekarang
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
