import React, { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl } from '../data/siteConfig';
import { useStore } from '../context/StoreContext';
import { ChannelChips } from '../components/ChannelChips';
import './InnerPages.css';

export const ContactPage: React.FC = () => {
  const { showToast } = useStore();
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [topic, setTopic] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim() || !message.trim()) {
      setError('Mohon lengkapi nama, kontak (email/WhatsApp), dan pesan Anda.');
      return;
    }
    setError('');
    setSubmitted(true);
    showToast('Pesan siap dikirim! Anda juga bisa teruskan langsung ke WhatsApp.');
  };

  const forwardViaWhatsApp = () => {
    const text = `Halo ${SITE_CONFIG.brandName},\nNama: ${name}\nKontak: ${contact}\nTopik: ${
      topic || 'Pertanyaan Umum'
    }\nPesan: ${message}`;
    window.open(buildWhatsAppUrl(text), '_blank', 'noopener,noreferrer');
  };

  const infoItems = [
    { label: 'WhatsApp Resmi', value: `[${SITE_CONFIG.channels.whatsappDisplay}]` },
    { label: 'Email Layanan', value: `[${SITE_CONFIG.channels.emailDisplay}]` },
    { label: 'Jam Operasional', value: `[${SITE_CONFIG.channels.hoursDisplay}]` },
    { label: 'Alamat / Studio', value: `[${SITE_CONFIG.channels.addressDisplay}]` },
  ];

  return (
    <section className="page-band-ivory">
      <div className="container">
        <div className="contact-split">
          <div>
            <h1 className="page-hero-title" style={{ marginBottom: 12 }}>
              Hubungi Tim Calanande
            </h1>
            <p className="page-hero-sub" style={{ marginBottom: 24 }}>
              Hubungi tim kami untuk konsultasi varian, pemesanan via WhatsApp, atau pengadaan
              rumah tangga dan kantor ({SITE_CONFIG.channels.businessHandle}).
            </p>

            <div style={{ marginBottom: 22 }}>
              {infoItems.map((item) => (
                <div key={item.label} className="contact-info-row">
                  <div className="contact-info-row__label">{item.label}</div>
                  <div className="contact-info-row__val">{item.value}</div>
                </div>
              ))}
            </div>

            <ChannelChips variant="light" />
          </div>

          <div className="form-card">
            <h2 className="font-display" style={{ fontSize: 26, margin: '0 0 18px' }}>
              Kirim Pesan Langsung
            </h2>

            {submitted ? (
              <div
                style={{
                  backgroundColor: 'var(--accent-soft-sage)',
                  border: '1px solid var(--border-sage)',
                  borderRadius: 14,
                  padding: 20,
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    fontWeight: 700,
                    color: 'var(--accent-forest)',
                    marginBottom: 8,
                  }}
                >
                  <CheckCircle2 size={18} />
                  <span>Pesan Anda telah tercatat!</span>
                </div>
                <p style={{ fontSize: 13.5, color: 'var(--text-ink)', margin: '0 0 16px' }}>
                  Terima kasih, <strong>{name}</strong>. Untuk respons paling cepat, teruskan pesan
                  ini langsung ke admin WhatsApp kami atau kirim pesan baru.
                </p>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    onClick={forwardViaWhatsApp}
                    className="btn-forest"
                    style={{ height: 42, padding: '0 18px', fontSize: 13 }}
                  >
                    <span>Kirim via WhatsApp</span>
                    <ArrowRight size={15} />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setContact('');
                      setTopic('');
                      setMessage('');
                    }}
                    className="btn-outline"
                    style={{ height: 42, padding: '0 16px', fontSize: 13 }}
                  >
                    Tulis Pesan Lain
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="form-field">
                  <label htmlFor="contact-name" className="form-label">
                    Nama Lengkap
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    className="form-input"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Masukkan nama Anda"
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="contact-info" className="form-label">
                    Email atau Nomor WhatsApp
                  </label>
                  <input
                    id="contact-info"
                    type="text"
                    className="form-input"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="Contoh: nama@email.com / 0812..."
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="contact-topic" className="form-label">
                    Topik Pesanan / Pertanyaan
                  </label>
                  <input
                    id="contact-topic"
                    type="text"
                    className="form-input"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    placeholder="Pemesanan Kopi Bubuk / Grosir / Lainnya"
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="contact-msg" className="form-label">
                    Pesan
                  </label>
                  <textarea
                    id="contact-msg"
                    className="form-textarea"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tuliskan varian yang ingin ditanyakan atau jumlah kebutuhan..."
                  />
                </div>

                {error && (
                  <p style={{ color: '#b42318', fontSize: 12.5, margin: '0 0 12px' }}>{error}</p>
                )}

                <button
                  type="submit"
                  className="btn-forest"
                  style={{ width: '100%', height: 48, fontSize: 14, marginBottom: 16 }}
                >
                  <span>Kirim Pesan</span>
                  <ArrowRight size={16} />
                </button>
              </form>
            )}

            <div style={{ marginTop: 16 }}>
              <ChannelChips variant="light" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
