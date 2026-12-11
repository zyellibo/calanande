'use client';

import { CheckCircle2, LogOut, MapPin, MessageCircle, Package, RotateCcw, X } from 'lucide-react';
import { useEffect, useState } from 'react';

import { formatRupiah } from '@/config/calanande';
import { useRouter } from '@/i18n/navigation';
import { type CustomerAccount, type StoredOrder, useStorefrontStore } from '@/stores';
import type { ProductVO } from '@/types/value-objects';

export function AccountModal({ products }: { products: readonly ProductVO[] }) {
  const user = useStorefrontStore((s) => s.user);
  const orders = useStorefrontStore((s) => s.orders);
  const accountModalOpen = useStorefrontStore((s) => s.accountModalOpen);
  const setAccountModalOpen = useStorefrontStore((s) => s.setAccountModalOpen);
  const updateProfile = useStorefrontStore((s) => s.updateProfile);
  const reorderFromHistory = useStorefrontStore((s) => s.reorderFromHistory);
  const openGeneralWhatsApp = useStorefrontStore((s) => s.openGeneralWhatsApp);
  const logout = useStorefrontStore((s) => s.logout);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setAccountModalOpen(false);
    };
    if (accountModalOpen) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [accountModalOpen, setAccountModalOpen]);

  if (!accountModalOpen || !user) return null;

  return (
    <AccountModalContent
      key={user.id}
      user={user}
      orders={orders}
      products={products}
      setAccountModalOpen={setAccountModalOpen}
      updateProfile={updateProfile}
      reorderFromHistory={reorderFromHistory}
      openGeneralWhatsApp={openGeneralWhatsApp}
      logout={logout}
    />
  );
}
AccountModal.displayName = 'AccountModal';

function AccountModalContent({
  user,
  orders,
  products,
  setAccountModalOpen,
  updateProfile,
  reorderFromHistory,
  openGeneralWhatsApp,
  logout,
}: {
  user: CustomerAccount;
  orders: StoredOrder[];
  products: readonly ProductVO[];
  setAccountModalOpen: (v: boolean) => void;
  updateProfile: (updates: {
    name: string;
    whatsapp: string;
    address: string;
    favoriteRoast: string;
  }) => void;
  reorderFromHistory: (order: StoredOrder, catalog?: readonly ProductVO[]) => void;
  openGeneralWhatsApp: (customMsg?: string) => void;
  logout: () => void;
}) {
  const router = useRouter();
  const [name, setName] = useState(user.name);
  const [whatsapp, setWhatsapp] = useState(user.whatsapp);
  const [address, setAddress] = useState(user.address || 'Jl. Kemang Raya No. 18, Jakarta Selatan');
  const [favoriteRoast, setFavoriteRoast] = useState(user.favoriteRoast || 'Medium Roast');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({ name, whatsapp, address, favoriteRoast });
  };

  return (
    <div
      className="bg-foreground/55 fixed inset-0 z-[1500] flex items-center justify-center p-5 backdrop-blur-xs"
      onClick={() => setAccountModalOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label="Profil & Lacak Pesanan"
    >
      <div
        className="bg-card border-border max-h-[90vh] w-full max-w-[580px] overflow-y-auto rounded-2xl border p-7 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="font-display m-0 text-2xl">Akun {user.name}</h2>
            <p className="text-foreground-muted mt-0.5 text-[13px]">
              {user.email} · {user.whatsapp}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setAccountModalOpen(false)}
            aria-label="Tutup modal akun"
            className="border-border bg-background inline-flex size-8.5 items-center justify-center rounded-full border"
          >
            <X size={16} />
          </button>
        </div>

        <form
          onSubmit={handleSave}
          className="bg-surface mb-4.5 flex flex-col gap-2.5 rounded-[14px] p-4"
        >
          <div className="flex items-center gap-1.5 text-[13px] font-semibold">
            <MapPin size={15} className="text-primary" />
            <span>Profil, Alamat Tersimpan &amp; Preferensi Sangrai</span>
          </div>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Nama penerima"
              aria-label="Nama penerima"
              className="border-border bg-card h-9.5 rounded-lg border px-3 text-[13px]"
            />
            <input
              type="tel"
              value={whatsapp}
              onChange={(e) => setWhatsapp(e.target.value)}
              placeholder="Nomor WhatsApp"
              aria-label="Nomor WhatsApp"
              className="border-border bg-card h-9.5 rounded-lg border px-3 text-[13px]"
            />
          </div>

          <input
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="Masukkan alamat pengiriman lengkap"
            aria-label="Alamat pengiriman lengkap"
            className="border-border bg-card h-10 rounded-lg border px-3 text-[13px]"
          />

          <div className="flex flex-wrap gap-2">
            <select
              value={favoriteRoast}
              onChange={(e) => setFavoriteRoast(e.target.value)}
              aria-label="Preferensi level sangrai"
              className="border-border bg-card h-9.5 flex-1 rounded-lg border px-2.5 text-[13px]"
            >
              <option value="Light Roast">Light Roast (Cerah &amp; ringan)</option>
              <option value="Medium Roast">Medium Roast (Seimbang &amp; halus)</option>
              <option value="Dark Roast">Dark Roast (Tebal &amp; pekat)</option>
            </select>
            <button
              type="submit"
              className="bg-primary text-primary-foreground border-primary hover:bg-primary-hover inline-flex h-9.5 items-center justify-center rounded-lg border px-4 text-[13px] font-semibold transition-colors"
            >
              Simpan Profil
            </button>
          </div>
        </form>

        <div className="mb-4.5">
          <div className="mb-2.5 flex items-center gap-1.5 text-sm font-semibold">
            <Package size={16} className="text-primary" />
            <span>Riwayat &amp; Lacak Pesanan ({orders.length})</span>
          </div>
          <div className="flex flex-col gap-2.5">
            {orders.map((ord) => (
              <div key={ord.id} className="border-border bg-background rounded-xl border p-3">
                <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-foreground text-[13px] font-bold">
                    Pesanan #{ord.id} · {ord.date}
                  </span>
                  <span className="text-primary bg-sage inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold">
                    <CheckCircle2 size={12} />
                    {ord.status}
                  </span>
                </div>
                <div className="text-foreground-muted text-xs">
                  {ord.items
                    .map((i) => `${i.name}${i.variant ? ` (${i.variant})` : ''} (${i.qty}x)`)
                    .join(' + ')}
                </div>
                {ord.shippingAddress && (
                  <div className="text-foreground-muted mt-1 text-[11.5px]">
                    Kirim ke: {ord.shippingAddress}
                  </div>
                )}
                <div className="text-primary mt-2 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
                  <span>
                    {ord.paymentMethod} · Total: {formatRupiah(ord.total)}
                  </span>
                  <div className="flex gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        reorderFromHistory(ord, products);
                        router.push('/cart');
                      }}
                      className="border-border bg-card text-foreground hover:border-primary inline-flex h-7 items-center gap-1.5 rounded-lg border px-2.5 text-[11.5px] font-medium"
                    >
                      <RotateCcw size={12} />
                      <span>Pesan Ulang</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        openGeneralWhatsApp(
                          `Halo Calanande, saya ingin menanyakan status Pesanan #${ord.id} (${formatRupiah(ord.total)}).`,
                        )
                      }
                      className="border-border bg-card text-foreground hover:border-primary inline-flex h-7 items-center gap-1.5 rounded-lg border px-2.5 text-[11.5px] font-medium"
                    >
                      <MessageCircle size={12} className="text-primary" />
                      <span>Cek via WA</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={logout}
          className="border-border bg-card text-foreground hover:border-primary hover:bg-background inline-flex h-10.5 w-full items-center justify-center gap-2 rounded-lg border text-[13px] font-medium transition-colors"
        >
          <LogOut size={15} />
          <span>Keluar dari Akun</span>
        </button>
      </div>
    </div>
  );
}
