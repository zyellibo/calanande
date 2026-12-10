import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, LogOut, MapPin, MessageCircle, Package, RotateCcw, X } from 'lucide-react';
import { useStore, type StoredOrder, type UserAccount } from '../context/useStore';
import { formatRupiah } from '../data/siteConfig';

export const AccountModal: React.FC = () => {
  const {
    user,
    orders,
    accountModalOpen,
    setAccountModalOpen,
    updateProfile,
    reorderFromHistory,
    openGeneralWhatsApp,
    logout,
  } = useStore();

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
      setAccountModalOpen={setAccountModalOpen}
      updateProfile={updateProfile}
      reorderFromHistory={reorderFromHistory}
      openGeneralWhatsApp={openGeneralWhatsApp}
      logout={logout}
    />
  );
};

const AccountModalContent: React.FC<{
  user: UserAccount;
  orders: StoredOrder[];
  setAccountModalOpen: (v: boolean) => void;
  updateProfile: (updates: {
    name: string;
    whatsapp: string;
    address: string;
    favoriteRoast: string;
  }) => void;
  reorderFromHistory: (order: StoredOrder) => void;
  openGeneralWhatsApp: (customMsg?: string) => void;
  logout: () => void;
}> = ({
  user,
  orders,
  setAccountModalOpen,
  updateProfile,
  reorderFromHistory,
  openGeneralWhatsApp,
  logout,
}) => {
  const navigate = useNavigate();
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
      className="modal-backdrop"
      onClick={() => setAccountModalOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label="Profil & Lacak Pesanan"
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 580 }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 16,
          }}
        >
          <div>
            <h2 className="font-display" style={{ margin: 0, fontSize: 24 }}>
              Akun {user.name}
            </h2>
            <p style={{ margin: '2px 0 0', fontSize: 13, color: 'var(--muted-slate)' }}>
              {user.email} · {user.whatsapp}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setAccountModalOpen(false)}
            aria-label="Tutup modal akun"
            style={{
              width: 34,
              height: 34,
              borderRadius: 999,
              border: '1px solid var(--border-hairline)',
              backgroundColor: 'var(--bg-ivory)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <X size={16} />
          </button>
        </div>

        {/* Saved Profile, Address & Roast Preference */}
        <form
          onSubmit={handleSave}
          style={{
            backgroundColor: 'var(--surface-stone)',
            borderRadius: 14,
            padding: 16,
            marginBottom: 18,
            display: 'flex',
            flexDirection: 'column',
            gap: 10,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 600, fontSize: 13 }}>
            <MapPin size={15} color="var(--accent-forest)" />
            <span>Profil, Alamat Tersimpan &amp; Preferensi Sangrai</span>
          </div>

          <div className="account-form-grid">
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Nama penerima"
              aria-label="Nama penerima"
              style={{
                height: 38,
                padding: '0 12px',
                borderRadius: 8,
                border: '1px solid var(--border-hairline)',
                backgroundColor: 'var(--raised-white)',
                fontSize: 13,
              }}
            />
            <input
              type="tel"
              value={whatsapp}
              onChange={(e) => setWhatsapp(e.target.value)}
              placeholder="Nomor WhatsApp"
              aria-label="Nomor WhatsApp"
              style={{
                height: 38,
                padding: '0 12px',
                borderRadius: 8,
                border: '1px solid var(--border-hairline)',
                backgroundColor: 'var(--raised-white)',
                fontSize: 13,
              }}
            />
          </div>

          <input
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="Masukkan alamat pengiriman lengkap"
            aria-label="Alamat pengiriman lengkap"
            style={{
              height: 40,
              padding: '0 12px',
              borderRadius: 8,
              border: '1px solid var(--border-hairline)',
              backgroundColor: 'var(--raised-white)',
              fontSize: 13,
            }}
          />
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <select
              value={favoriteRoast}
              onChange={(e) => setFavoriteRoast(e.target.value)}
              aria-label="Preferensi level sangrai"
              style={{
                flex: 1,
                height: 38,
                padding: '0 10px',
                borderRadius: 8,
                border: '1px solid var(--border-hairline)',
                backgroundColor: 'var(--raised-white)',
                fontSize: 13,
              }}
            >
              <option value="Light Roast">Light Roast (Cerah &amp; ringan)</option>
              <option value="Medium Roast">Medium Roast (Seimbang &amp; halus)</option>
              <option value="Dark Roast">Dark Roast (Tebal &amp; pekat)</option>
            </select>
            <button
              type="submit"
              className="btn-forest"
              style={{ height: 38, padding: '0 16px', fontSize: 13, borderRadius: 8 }}
            >
              Simpan Profil
            </button>
          </div>
        </form>

        {/* Order Tracking */}
        <div style={{ marginBottom: 18 }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              fontWeight: 600,
              fontSize: 14,
              marginBottom: 10,
            }}
          >
            <Package size={16} color="var(--accent-forest)" />
            <span>Riwayat &amp; Lacak Pesanan ({orders.length})</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {orders.map((ord) => (
              <div
                key={ord.id}
                style={{
                  border: '1px solid var(--border-hairline)',
                  borderRadius: 12,
                  padding: 12,
                  backgroundColor: 'var(--bg-ivory)',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: 6,
                    gap: 8,
                    flexWrap: 'wrap',
                  }}
                >
                  <span style={{ fontWeight: 700, fontSize: 13, color: 'var(--text-ink)' }}>
                    Pesanan #{ord.id} · {ord.date}
                  </span>
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 4,
                      fontSize: 11,
                      fontWeight: 600,
                      color: 'var(--accent-forest)',
                      backgroundColor: 'var(--accent-soft-sage)',
                      padding: '3px 8px',
                      borderRadius: 999,
                    }}
                  >
                    <CheckCircle2 size={12} />
                    {ord.status}
                  </span>
                </div>
                <div style={{ fontSize: 12, color: 'var(--muted-slate)' }}>
                  {ord.items
                    .map((i) => `${i.name}${i.variant ? ` (${i.variant})` : ''} (${i.qty}x)`)
                    .join(' + ')}
                </div>
                {ord.shippingAddress && (
                  <div style={{ fontSize: 11.5, color: 'var(--muted-slate)', marginTop: 4 }}>
                    Kirim ke: {ord.shippingAddress}
                  </div>
                )}
                <div
                  style={{
                    marginTop: 8,
                    fontSize: 12,
                    fontWeight: 600,
                    color: 'var(--accent-forest)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: 8,
                  }}
                >
                  <span>
                    {ord.paymentMethod} · Total: {formatRupiah(ord.total)}
                  </span>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button
                      type="button"
                      onClick={() => {
                        reorderFromHistory(ord);
                        navigate('/cart');
                      }}
                      className="btn-outline"
                      style={{ height: 28, padding: '0 10px', fontSize: 11.5 }}
                    >
                      <RotateCcw size={12} />
                      <span>Pesan Ulang</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        openGeneralWhatsApp(
                          `Halo Calanande, saya ingin menanyakan status Pesanan #${ord.id} (${formatRupiah(ord.total)}).`
                        )
                      }
                      className="btn-outline"
                      style={{ height: 28, padding: '0 10px', fontSize: 11.5 }}
                    >
                      <MessageCircle size={12} color="var(--accent-forest)" />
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
          className="btn-outline"
          style={{ width: '100%', height: 42, fontSize: 13 }}
        >
          <LogOut size={15} />
          <span>Keluar dari Akun</span>
        </button>
      </div>
    </div>
  );
};
