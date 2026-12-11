'use client';

import { CALANANDE_CONFIG } from '@/config/calanande';
import { cn } from '@/lib/cn';
import { useStorefrontStore } from '@/stores';

import { InstagramIcon, TikTokIcon, WhatsAppIcon } from './BrandIcons';

export interface ChannelChipsProps {
  variant?: 'light' | 'dark' | 'glass';
}

export function ChannelChips({ variant = 'light' }: ChannelChipsProps) {
  const openGeneralWhatsApp = useStorefrontStore((s) => s.openGeneralWhatsApp);

  const chipClass = cn(
    'inline-flex h-8 items-center gap-2 rounded-full border px-3.5 text-xs font-medium transition-all duration-150 hover:-translate-y-0.5',
    variant === 'dark' &&
      'bg-forest-deep/65 border-background/25 text-background hover:bg-forest-deep/90 hover:border-background/50',
    variant === 'glass' &&
      'bg-background/15 border-background/30 text-background hover:bg-background/25',
    variant === 'light' && 'bg-card border-border text-foreground hover:border-primary',
  );

  return (
    <div className="flex flex-wrap items-center gap-2.5">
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
        href={CALANANDE_CONFIG.channels.instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={chipClass}
      >
        <InstagramIcon size={16} />
        <span>{CALANANDE_CONFIG.channels.instagramHandle}</span>
      </a>

      <a
        href={CALANANDE_CONFIG.channels.tiktokUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={chipClass}
      >
        <TikTokIcon size={16} />
        <span>{CALANANDE_CONFIG.channels.tiktokHandle}</span>
      </a>
    </div>
  );
}
ChannelChips.displayName = 'ChannelChips';
