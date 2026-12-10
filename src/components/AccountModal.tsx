import React, { useState } from 'react';
import { CheckCircle2, LogOut, MapPin, Package, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatRupiah } from '../data/siteConfig';

export const AccountModal: React.FC = () => {
  const { user, orders, accountModalOpen, setAccountModalOpen, updateAddress, logout } = useStore();

  if (!accountModalOpen || !user) return null;

  return (
    <AccountModalContent
      key={user.id}
      user={user}
      orders={orders}
      setAccountModalOpen={setAccountModalOpen}
      updateAddress={updateAddress}
      logout={logout}
    />
  );
};

const AccountModalContent: React.FC<{
  user: NonNullable<ReturnType<typeof useStore>['user']>;
  orders: ReturnType<typeof useStore>['orders'];
  setAccountModalOpen: (v: boolean) => void;
  updateAddress: (address: string, favoriteRoast: string) => void;
  logout: () => void;
}> = ({ user, orders, setAccountModalOpen, updateAddress, logout }) => {
  const [address, setAddress] = useState(user.address || 'Jl. Kemang Raya No. 18, Jakarta Selatan');
  const [favoriteRoast, setFavoriteRoast] = useState(user.favoriteRoast || 'Medium Roast');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateAddress(address, favoriteRoast);
  };

  return (
    <div
      className="modal-backdrop"
      onClick={() => setAccountModalOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label="Profil & Lacak Pesanan"
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 560 }}>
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

        {/* Saved Address & Roast Preference */}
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
            <span>Alamat Tersimpan & Preferensi Sangrai</span>
          </div>
          <input
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="Masukkan alamat pengiriman lengkap"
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
              <option value="Light Roast">Light Roast (Cerah & ringan)</option>
              <option value="Medium Roast">Medium Roast (Seimbang & halus)</option>
              <option value="Dark Roast">Dark Roast (Tebal & pekat)</option>
            </select>
            <button
              type="submit"
              className="btn-forest"
              style={{ height: 38, padding: '0 16px', fontSize: 13, borderRadius: 8 }}
            >
              Simpan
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
            <span>Riwayat & Lacak Pesanan ({orders.length})</span>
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
                  {ord.items.map((i) => `${i.name} (${i.qty}x)`).join(' + ')}
                </div>
                <div
                  style={{
                    marginTop: 6,
                    fontSize: 12,
                    fontWeight: 600,
                    color: 'var(--accent-forest)',
                    display: 'flex',
                    justifyContent: 'space-between',
                  }}
                >
                  <span>{ord.paymentMethod}</span>
                  <span>Total: {formatRupiah(ord.total)}</span>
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
