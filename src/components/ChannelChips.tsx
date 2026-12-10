import React from 'react';
import { SITE_CONFIG } from '../data/siteConfig';
import { useStore } from '../context/StoreContext';
import { InstagramIcon, TikTokIcon, WhatsAppIcon } from './Icons';

interface ChannelChipsProps {
  variant?: 'light' | 'dark' | 'glass';
}

export const ChannelChips: React.FC<ChannelChipsProps> = ({ variant = 'light' }) => {
  const { openGeneralWhatsApp } = useStore();
  const chipClass =
    variant === 'dark'
      ? 'channel-chip channel-chip--dark'
      : variant === 'glass'
      ? 'channel-chip channel-chip--glass'
      : 'channel-chip';

  const tiktokColor = variant === 'light' ? '#132219' : '#f9f6f0';

  return (
    <div className="channel-chips">
      <button
        type="button"
        className={chipClass}
        onClick={() => openGeneralWhatsApp()}
        aria-label="Pesan via WhatsApp Resmi"
      >
        <WhatsAppIcon size={16} />
        <span>WhatsApp</span>
      </button>

      <a
        href={SITE_CONFIG.channels.instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={chipClass}
      >
        <InstagramIcon size={16} />
        <span>{SITE_CONFIG.channels.instagramHandle}</span>
      </a>

      <a
        href={SITE_CONFIG.channels.tiktokUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={chipClass}
      >
        <TikTokIcon size={16} color={tiktokColor} />
        <span>{SITE_CONFIG.channels.tiktokHandle}</span>
      </a>
    </div>
  );
};
