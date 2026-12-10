import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ChannelChips } from '../components/ChannelChips';
import './InnerPages.css';

export const OurStoryPage: React.FC = () => {
  const values = [
    {
      title: '01 · Kejujuran Bahan',
      desc: 'Hanya mencantumkan asal biji, proses, dan profil rasa yang telah terverifikasi secara transparan.',
    },
    {
      title: '02 · Presisi Gilingan',
      desc: 'Ukuran partikel gilingan terukur agar penyeduh rumahan mendapat hasil konsisten di cangkir pertama.',
    },
    {
      title: '03 · Urban Sanctuary',
      desc: 'Momen jeda yang tenang untuk menemani pagi, pekerjaan, dan ruang keluarga di rumah.',
    },
  ];

  return (
    <div>
      <section className="page-band-stone">
        <div className="container">
          <h1 className="page-hero-title">
            Tentang Calanande: Urban Sanctuary untuk penikmat kopi di rumah.
          </h1>
          <p className="page-hero-sub">
            Kopi bubuk kemasan spesialti yang memadukan kejujuran bahan baku, presisi gilingan, dan
            kemudahan seduh di rumah.
          </p>
        </div>
      </section>

      <section className="page-band-ivory">
        <div className="container">
          <div className="story-split">
            <div className="story-photo-box">
              <img
                src="/assets/images/e5329028041187ac7dec2b7b.jpg"
                alt="Biji kopi pilihan Calanande"
              />
            </div>

            <div>
              <h2 className="font-display" style={{ fontSize: 34, margin: '0 0 14px', lineHeight: 1.15 }}>
                Berawal dari ritual pagi yang tenang.
              </h2>
              <p
                style={{
                  fontSize: 15,
                  lineHeight: 1.65,
                  color: 'var(--muted-slate)',
                  margin: '0 0 14px',
                }}
              >
                Calanande hadir menjembatani kualitas kedai spesialti dengan kepraktisan seduh
                rumahan—tanpa mesin mahal atau proses rumit tiap pagi.
              </p>
              <p
                style={{
                  fontSize: 14,
                  lineHeight: 1.6,
                  color: 'var(--accent-forest)',
                  margin: '0 0 22px',
                }}
              >
                Berbekal sertifikasi Halal Indonesia ID004100074114 dan karakter rasa Smooth,
                Balanced, serta Rich Aroma, setiap kemasan dirancang untuk menemani rutinitas Anda.
              </p>
              <Link
                to="/shop"
                className="btn-forest"
                style={{ height: 42, padding: '0 20px', fontSize: 13 }}
              >
                <span>Jelajahi Koleksi Kopi</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="page-band-stone" style={{ borderTop: '1px solid var(--border-hairline)', borderBottom: 'none' }}>
        <div className="container">
          <h2 className="font-display" style={{ fontSize: 36, margin: '0 0 24px' }}>
            Tiga Nilai yang Menjaga Setiap Kemasan
          </h2>

          <div className="values-3-grid">
            {values.map((v) => (
              <article key={v.title} className="value-card">
                <h3 className="value-card__title">{v.title}</h3>
                <p className="value-card__desc">{v.desc}</p>
              </article>
            ))}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
            <span style={{ fontSize: 13, color: 'var(--muted-slate)', fontWeight: 500 }}>
              Terhubung dengan kami:
            </span>
            <ChannelChips variant="light" />
          </div>
        </div>
      </section>
    </div>
  );
};
