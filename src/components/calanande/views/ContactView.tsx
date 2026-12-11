'use client';

import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';

import { buildWhatsAppUrl, CALANANDE_CONFIG } from '@/config/calanande';

import { ChannelChips } from '../ChannelChips';

export function ContactView() {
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
    toast.success('Pesan siap dikirim! Anda juga bisa teruskan langsung ke WhatsApp.');
  };

  const forwardViaWhatsApp = () => {
    const text = `Halo ${CALANANDE_CONFIG.brandName},\nNama: ${name}\nKontak: ${contact}\nTopik: ${
      topic || 'Pertanyaan Umum'
    }\nPesan: ${message}`;
    window.open(buildWhatsAppUrl(text), '_blank', 'noopener,noreferrer');
  };

  const infoItems = [
    { label: 'WhatsApp Resmi', value: CALANANDE_CONFIG.channels.whatsappDisplay },
    { label: 'Email Layanan', value: CALANANDE_CONFIG.channels.emailDisplay },
    { label: 'Jam Operasional', value: CALANANDE_CONFIG.channels.hoursDisplay },
    { label: 'Alamat / Studio', value: CALANANDE_CONFIG.channels.addressDisplay },
  ];

  return (
    <main>
      <section className="bg-background py-7 pb-10 sm:py-12 sm:pb-16">
        <div className="container-page">
          <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-[520px_1fr] lg:gap-16">
            <div>
              <h1 className="font-display text-foreground mb-3 text-[32px] leading-[1.1] font-medium lg:text-[46px]">
                Hubungi Tim Calanande
              </h1>
              <p className="text-foreground-muted mb-6 max-w-[680px] text-[15px] leading-relaxed">
                Hubungi tim kami untuk konsultasi varian, pemesanan via WhatsApp, atau pengadaan
                rumah tangga dan kantor ({CALANANDE_CONFIG.channels.businessHandle}).
              </p>

              <div className="mb-5.5">
                {infoItems.map((item) => (
                  <div key={item.label} className="border-border border-t py-3.5">
                    <div className="text-foreground-muted mb-1 text-xs">{item.label}</div>
                    <div className="text-foreground text-[15px] font-semibold">{item.value}</div>
                  </div>
                ))}
              </div>

              <ChannelChips variant="light" />
            </div>

            <div className="bg-card border-border rounded-[20px] border p-4.5 shadow-xs sm:p-8">
              <h2 className="font-display mb-4.5 text-[26px]">Kirim Pesan Langsung</h2>

              {submitted ? (
                <div className="bg-sage border-border-sage rounded-[14px] border p-5">
                  <div className="text-primary mb-2 flex items-center gap-2 font-bold">
                    <CheckCircle2 size={18} />
                    <span>Pesan Anda telah tercatat!</span>
                  </div>
                  <p className="text-foreground mb-4 text-[13.5px]">
                    Terima kasih, <strong>{name}</strong>. Untuk respons paling cepat, teruskan
                    pesan ini langsung ke admin WhatsApp kami atau kirim pesan baru.
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    <button
                      type="button"
                      onClick={forwardViaWhatsApp}
                      className="bg-primary text-primary-foreground border-primary hover:bg-primary-hover inline-flex h-[42px] items-center gap-2 rounded-full border px-4.5 text-[13px] font-semibold"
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
                      className="bg-card border-border text-foreground hover:border-primary inline-flex h-[42px] items-center rounded-lg border px-4 text-[13px] font-medium"
                    >
                      Tulis Pesan Lain
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="mb-4 flex flex-col gap-1.5">
                    <label
                      htmlFor="contact-name"
                      className="text-foreground text-[13px] font-semibold"
                    >
                      Nama Lengkap
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Masukkan nama Anda"
                      className="border-border bg-background text-foreground focus:border-primary focus:bg-card h-[43px] w-full rounded-lg border px-3.5 text-[13.5px] outline-none"
                    />
                  </div>

                  <div className="mb-4 flex flex-col gap-1.5">
                    <label
                      htmlFor="contact-info"
                      className="text-foreground text-[13px] font-semibold"
                    >
                      Email atau Nomor WhatsApp
                    </label>
                    <input
                      id="contact-info"
                      type="text"
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="Contoh: nama@email.com / 0812..."
                      className="border-border bg-background text-foreground focus:border-primary focus:bg-card h-[43px] w-full rounded-lg border px-3.5 text-[13.5px] outline-none"
                    />
                  </div>

                  <div className="mb-4 flex flex-col gap-1.5">
                    <label
                      htmlFor="contact-topic"
                      className="text-foreground text-[13px] font-semibold"
                    >
                      Topik Pesanan / Pertanyaan
                    </label>
                    <input
                      id="contact-topic"
                      type="text"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      placeholder="Pemesanan Kopi Bubuk / Grosir / Lainnya"
                      className="border-border bg-background text-foreground focus:border-primary focus:bg-card h-[43px] w-full rounded-lg border px-3.5 text-[13.5px] outline-none"
                    />
                  </div>

                  <div className="mb-4 flex flex-col gap-1.5">
                    <label
                      htmlFor="contact-msg"
                      className="text-foreground text-[13px] font-semibold"
                    >
                      Pesan
                    </label>
                    <textarea
                      id="contact-msg"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tuliskan varian yang ingin ditanyakan atau jumlah kebutuhan..."
                      className="border-border bg-background text-foreground focus:border-primary focus:bg-card min-h-24 w-full resize-y rounded-lg border px-3.5 py-3 text-[13.5px] outline-none"
                    />
                  </div>

                  {error && <p className="text-destructive mb-3 text-[12.5px]">{error}</p>}

                  <button
                    type="submit"
                    className="bg-primary text-primary-foreground border-primary hover:bg-primary-hover mb-4 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border text-sm font-semibold transition-colors"
                  >
                    <span>Kirim Pesan</span>
                    <ArrowRight size={16} />
                  </button>
                </form>
              )}

              <div className="mt-4">
                <ChannelChips variant="light" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
ContactView.displayName = 'ContactView';
