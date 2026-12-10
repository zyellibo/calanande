export const SITE_CONFIG = {
  brandName: 'CALANANDE',
  brandTag: 'Specialty Coffee',
  tagline: 'Urban Sanctuary',
  halalId: 'ID004100074114',
  halalLabel: 'Halal Indonesia ID004100074114',
  copyright: '© 2026 Calanande Specialty Coffee · Halal ID004100074114',
  channels: {
    whatsappNumber: '6281234567890', // Ganti dengan nomor WhatsApp resmi Calanande
    whatsappDisplay: '+62 8xx-xxxx-xxxx · Perlu Konfirmasi',
    instagramHandle: 'calanande.cff',
    instagramUrl: 'https://www.instagram.com/calanande.cff/',
    tiktokHandle: 'calanande.coffee',
    tiktokUrl: 'https://www.tiktok.com/@calanande.coffee',
    businessHandle: '@calanandeforbusiness',
    email: 'hello@calanande.id',
    emailDisplay: 'hello@calanande... · Perlu Konfirmasi',
    hoursDisplay: 'Senin–Sabtu, Jam Kerja · Perlu Konfirmasi',
    addressDisplay: 'Alamat Resmi · Perlu Konfirmasi',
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
  if (amount === null) return 'Rp [Perlu Konfirmasi]';
  return 'Rp ' + amount.toLocaleString('id-ID');
}
