export const SITE_CONFIG = {
  brandName: 'CALANANDE',
  brandTag: 'Specialty Coffee',
  tagline: 'Urban Sanctuary',
  halalId: 'ID004100074114',
  halalLabel: 'Halal Indonesia ID004100074114',
  copyright: '© 2026 Calanande Specialty Coffee · Halal ID004100074114',
  channels: {
    whatsappNumber: '6281234567890', // Ganti dengan nomor WhatsApp resmi Calanande
    whatsappDisplay: '+62 812-3456-7890 (Admin Resmi)',
    instagramHandle: 'calanande.cff',
    instagramUrl: 'https://www.instagram.com/calanande.cff/',
    tiktokHandle: 'calanande.coffee',
    tiktokUrl: 'https://www.tiktok.com/@calanande.coffee',
    businessHandle: '@calanandeforbusiness',
    email: 'hello@calanande.id',
    emailDisplay: 'hello@calanande.id',
    hoursDisplay: 'Senin – Sabtu, 09.00 – 17.00 WIB',
    addressDisplay: 'Jakarta, Indonesia (Studio & Pengiriman)',
  },
  promoCodes: {
    SEDUHSERU: { code: 'SEDUHSERU', discountAmount: 10000, label: 'Potongan Rp 10.000' },
    CALANANDE10: { code: 'CALANANDE10', discountPercent: 10, label: 'Diskon 10%' },
  },
};

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${SITE_CONFIG.channels.whatsappNumber}?text=${encoded}`;
}

export function formatRupiah(amount: number | null): string {
  if (amount === null) return 'Tanya Admin (WA)';
  return 'Rp ' + amount.toLocaleString('id-ID');
}
