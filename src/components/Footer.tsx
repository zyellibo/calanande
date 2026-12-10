import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { SITE_CONFIG } from '../data/siteConfig';
import { useStore } from '../context/StoreContext';
import { InstagramIcon, TikTokIcon, WhatsAppIcon } from './Icons';
import './Footer.css';

export const Footer: React.FC = () => {
  const { pathname } = useLocation();
  const { openGeneralWhatsApp } = useStore();
  const isHome = pathname === '/';

  return (
    <footer>
      {isHome && (
        <div className="footer-full">
          <div className="footer-full__inner">
            <div className="footer-full__grid">
              <div>
                <div className="footer-full__lockup">
                  <img
                    src="/assets/images/c030781a8b6a17624db8db52.png"
                    alt="Calanande"
                    className="footer-full__logo"
                  />
                  <div>
                    <div className="footer-full__brand-name">CALANANDE</div>
                    <div className="footer-full__brand-tag">Specialty Coffee</div>
                  </div>
                </div>
                <p className="footer-full__bio">
                  Dari biji ke cangkir, penuh cerita. Edukasi kopi, tips seduh rumahan, dan rasa
                  otentik untuk penikmat kopi Indonesia.
                </p>
              </div>

              <div>
                <h3 className="footer-col__title">Produk &amp; Harga</h3>
                <ul className="footer-col__list">
                  <li>
                    <Link to="/product/calanande-100-robusta-200g" className="footer-col__link">
                      100% Robusta (200g)
                    </Link>
                  </li>
                  <li>
                    <Link to="/product/tumbler-calanande-500ml" className="footer-col__link">
                      Tumbler 500ml · Rp 47.000
                    </Link>
                  </li>
                  <li>
                    <Link to="/product/mug-calanande-200ml" className="footer-col__link">
                      Mug Calanande 200ml
                    </Link>
                  </li>
                  <li>
                    <Link to="/product/paper-filter-v60-01" className="footer-col__link">
                      Paper Filter V60 01 · Rp 22.500
                    </Link>
                  </li>
                  <li>
                    <Link to="/product/paper-filter-v60-02" className="footer-col__link">
                      Paper Filter V60 02 · Rp 25.000
                    </Link>
                  </li>
                  <li>
                    <Link to="/product/toples-calanande-680ml" className="footer-col__link">
                      Toples 680ml · Rp 60.000
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="footer-col__title">Stay in Touch</h3>
                <ul className="footer-col__list">
                  <li>
                    <a
                      href={SITE_CONFIG.channels.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="footer-col__link"
                    >
                      <InstagramIcon size={15} />
                      <span>Instagram @{SITE_CONFIG.channels.instagramHandle}</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={SITE_CONFIG.channels.tiktokUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="footer-col__link"
                    >
                      <TikTokIcon size={15} color="#ffffff" />
                      <span>TikTok @{SITE_CONFIG.channels.tiktokHandle}</span>
                    </a>
                  </li>
                  <li>
                    <button
                      type="button"
                      className="footer-col__link"
                      onClick={() => openGeneralWhatsApp()}
                    >
                      <WhatsAppIcon size={15} />
                      <span>WhatsApp Resmi</span>
                    </button>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="footer-col__title">Information</h3>
                <ul className="footer-col__list">
                  <li>
                    <Link to="/story" className="footer-col__link">
                      Halal {SITE_CONFIG.halalId}
                    </Link>
                  </li>
                  <li>
                    <Link to="/guide" className="footer-col__link">
                      Edukasi &amp; Tips Seduh
                    </Link>
                  </li>
                  <li>
                    <Link to="/contact" className="footer-col__link">
                      Bisnis {SITE_CONFIG.channels.businessHandle}
                    </Link>
                  </li>
                  <li>
                    <Link to="/contact" className="footer-col__link">
                      Hubungi Kami via WhatsApp
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="footer-col__title">Akun &amp; Belanja</h3>
                <ul className="footer-col__list">
                  <li>
                    <Link to="/login" className="footer-col__link">
                      Masuk Akun
                    </Link>
                  </li>
                  <li>
                    <Link to="/register" className="footer-col__link">
                      Daftar Akun Baru
                    </Link>
                  </li>
                  <li>
                    <Link to="/cart" className="footer-col__link">
                      Keranjang Belanja
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            <div className="footer-full__divider" />
            <div className="footer-full__bottom">
              <span>{SITE_CONFIG.copyright}</span>
              <span>
                IG @{SITE_CONFIG.channels.instagramHandle} · TikTok @
                {SITE_CONFIG.channels.tiktokHandle}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Compact bar shown on inner pages desktop + always on tablet & mobile */}
      <div className={`footer-bar ${isHome ? 'only-mobile-tablet' : ''}`}>
        <div className="footer-bar__inner">
          <div className="footer-bar__brand">CALANANDE · SPECIALTY COFFEE</div>
          <div className="footer-bar__links">
            <Link to="/shop">Shop</Link>
            <span>·</span>
            <Link to="/story">Our Story</Link>
            <span>·</span>
            <Link to="/guide">Coffee Guide</Link>
            <span>·</span>
            <Link to="/contact">Contact</Link>
            <span>·</span>
            <span>Halal {SITE_CONFIG.halalId}</span>
          </div>
          <div style={{ fontSize: 11.5, color: 'var(--footer-text-muted)' }}>
            © 2026 Calanande · IG @{SITE_CONFIG.channels.instagramHandle} · TikTok @
            {SITE_CONFIG.channels.tiktokHandle}
          </div>
        </div>
      </div>
    </footer>
  );
};
