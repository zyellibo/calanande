import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  MapPin,
  MessageCircle,
  Minus,
  Pencil,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Tag,
  Trash2,
  Truck,
  User,
  X,
  Zap,
} from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { SITE_CONFIG, buildWhatsAppUrl, formatRupiah } from '../data/siteConfig';
import { useStore, type StoredOrder } from '../context/useStore';
import { ProductVisual } from '../components/ProductVisual';
import './InnerPages.css';

export const CartPage: React.FC = () => {
  const {
    cart,
    cartCount,
    updateQty,
    removeFromCart,
    clearCart,
    user,
    setAccountModalOpen,
    placeOrder,
    showToast,
  } = useStore();

  const [recipientName, setRecipientName] = useState<string | null>(null);
  const [recipientWhatsapp, setRecipientWhatsapp] = useState<string | null>(null);
  const [shippingAddress, setShippingAddress] = useState<string | null>(null);
  const [orderNote, setOrderNote] = useState('');
  const [shipping, setShipping] = useState<'reguler' | 'instan'>('reguler');
  const [payment, setPayment] = useState<'QRIS' | 'Transfer Bank (VA)' | 'Bayar via WhatsApp'>('QRIS');
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<keyof typeof SITE_CONFIG.promoCodes | null>(null);
  const [checkoutError, setCheckoutError] = useState('');
  const [completedOrder, setCompletedOrder] = useState<StoredOrder | null>(null);

  const enrichedCart = useMemo(() => {
    return cart
      .map((item) => {
        const product = PRODUCTS.find((p) => p.id === item.productId);
        if (!product) return null;
        return { ...item, product };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);
  }, [cart]);

  const subtotalConfirmed = useMemo(() => {
    return enrichedCart.reduce((sum, item) => {
      return sum + (item.product.price ? item.product.price * item.qty : 0);
    }, 0);
  }, [enrichedCart]);

  const hasUnconfirmedItem = enrichedCart.some((i) => i.product.price === null);
  const shippingCost = enrichedCart.length === 0 ? 0 : shipping === 'reguler' ? 15000 : 25000;

  const discount = useMemo(() => {
    if (!appliedPromo) return 0;
    const promo = SITE_CONFIG.promoCodes[appliedPromo];
    if ('discountAmount' in promo) {
      return Math.min(promo.discountAmount, subtotalConfirmed);
    }
    if ('discountPercent' in promo) {
      return Math.round((subtotalConfirmed * promo.discountPercent) / 100);
    }
    return 0;
  }, [appliedPromo, subtotalConfirmed]);

  const total = Math.max(0, subtotalConfirmed + shippingCost - discount);

  const applyPromoCode = (rawCode: string) => {
    const code = rawCode.trim().toUpperCase();
    if (!code) return;
    if (code === 'SEDUHSERU' || code === 'CALANANDE10') {
      setAppliedPromo(code);
      setPromoInput('');
      showToast(`Kode promo ${code} (${SITE_CONFIG.promoCodes[code].label}) diterapkan!`);
    } else {
      showToast('Kode promo tidak valid. Coba: SEDUHSERU atau CALANANDE10');
    }
  };

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    applyPromoCode(promoInput);
  };

  const buildOrderMessage = (ord: {
    id?: string;
    items: { name: string; variant?: string; qty: number; price: number | null }[];
    shippingMethod: string;
    shippingCost: number;
    paymentMethod: string;
    discount: number;
    total: number;
    note?: string;
    recipientName?: string;
    recipientWhatsapp?: string;
    shippingAddress?: string;
  }) => {
    const lines = ord.items.map(
      (i) =>
        `- ${i.name}${i.variant ? ` (${i.variant})` : ''} x ${i.qty} = ${
          i.price !== null ? formatRupiah(i.price * i.qty) : 'Harga Tanya Admin'
        }`
    );
    return [
      ord.id
        ? `Halo ${SITE_CONFIG.brandName}, saya ingin konfirmasi Pesanan #${ord.id}:`
        : `Halo ${SITE_CONFIG.brandName}, saya ingin checkout pesanan:`,
      ...lines,
      `Pengiriman: ${ord.shippingMethod} (${formatRupiah(ord.shippingCost)})`,
      `Metode Bayar: ${ord.paymentMethod}`,
      ord.discount > 0 ? `Diskon: -${formatRupiah(ord.discount)}` : null,
      `Total: ${formatRupiah(ord.total)}${
        ord.items.some((i) => i.price === null) ? ' (+ item konfirmasi admin)' : ''
      }`,
      ord.recipientName ? `Penerima: ${ord.recipientName}` : null,
      ord.recipientWhatsapp ? `WhatsApp: ${ord.recipientWhatsapp}` : null,
      ord.shippingAddress ? `Alamat: ${ord.shippingAddress}` : null,
      ord.note ? `Catatan: ${ord.note}` : null,
    ]
      .filter(Boolean)
      .join('\n');
  };

  const resolvedName = (recipientName ?? user?.name ?? '').trim();
  const resolvedWa = (recipientWhatsapp ?? user?.whatsapp ?? '').trim();
  const resolvedAddress = (shippingAddress ?? user?.address ?? '').trim();

  const handleCheckoutWhatsApp = () => {
    const shippingLabel =
      shipping === 'reguler' ? 'Pengiriman Reguler (2–3 hari)' : 'Same Day / Kurir Instan';
    const msg = buildOrderMessage({
      items: enrichedCart.map((i) => ({
        name: i.product.name,
        variant: i.variantLabel,
        qty: i.qty,
        price: i.product.price,
      })),
      shippingMethod: shippingLabel,
      shippingCost,
      paymentMethod: payment,
      discount,
      total,
      note: orderNote.trim() || undefined,
      recipientName: resolvedName || undefined,
      recipientWhatsapp: resolvedWa || undefined,
      shippingAddress: resolvedAddress || undefined,
    });
    window.open(buildWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
  };

  const handleConfirmPayment = () => {
    if (enrichedCart.length === 0) return;
    if (!resolvedName || !resolvedWa || !resolvedAddress) {
      setCheckoutError('Lengkapi nama penerima, nomor WhatsApp, dan alamat pengiriman sebelum melanjutkan.');
      return;
    }
    const waDigits = resolvedWa.replace(/[\s\-+]/g, '');
    if (!/^(08|628)\d{7,12}$/.test(waDigits)) {
      setCheckoutError('Format nomor WhatsApp tidak valid (cth. 0812xxxxxxxx).');
      return;
    }
    setCheckoutError('');
    const shippingLabel =
      shipping === 'reguler' ? 'Pengiriman Reguler (2–3 hari)' : 'Same Day / Kurir Instan';
    const ord = placeOrder({
      items: enrichedCart.map((i) => ({
        productId: i.product.id,
        name: i.product.name,
        variant: i.variantLabel,
        qty: i.qty,
        price: i.product.price,
      })),
      shippingMethod: shippingLabel,
      shippingCost,
      paymentMethod: payment,
      discount,
      total,
      note: orderNote.trim() || undefined,
      recipientName: resolvedName,
      recipientWhatsapp: resolvedWa,
      shippingAddress: resolvedAddress,
    });
    setCompletedOrder(ord);
    showToast(`Pesanan #${ord.id} berhasil dibuat!`);
  };

  const robusta = PRODUCTS[0];

  return (
    <div>
      <section className="page-band-stone" style={{ padding: '28px 24px 32px' }}>
        <div className="container">
          <div style={{ fontSize: 12.5, color: 'var(--muted-slate)', marginBottom: 8 }}>
            <Link to="/shop">Shop</Link> &nbsp;/&nbsp; Keranjang &amp; Pembelian
          </div>
          <h1 className="font-display" style={{ fontSize: 40, margin: '0 0 8px', lineHeight: 1.1 }}>
            Keranjang belanja Anda.
          </h1>
          <p className="page-hero-sub">
            Periksa daftar produk, lengkapi alamat pengiriman, dan pilih metode pembayaran sebelum
            konfirmasi pesanan.
          </p>
        </div>
      </section>

      <section className="page-band-ivory">
        <div className="container">
          {completedOrder ? (
            <div className="cart-card" style={{ maxWidth: 680, margin: '0 auto', padding: 32 }}>
              <div style={{ textAlign: 'center', marginBottom: 24 }}>
                <div
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: 999,
                    backgroundColor: 'var(--accent-soft-sage)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 14px',
                  }}
                >
                  <CheckCircle2 size={28} color="var(--accent-forest)" />
                </div>
                <h2 className="font-display" style={{ fontSize: 30, margin: '0 0 8px' }}>
                  Pesanan #{completedOrder.id} Dibuat
                </h2>
                <p style={{ color: 'var(--muted-slate)', fontSize: 14, margin: 0 }}>
                  Status: <strong>{completedOrder.status}</strong> · Metode pembayaran{' '}
                  <strong>{completedOrder.paymentMethod}</strong>
                </p>
              </div>

              <div
                style={{
                  backgroundColor: 'var(--bg-ivory)',
                  border: '1px solid var(--border-hairline)',
                  borderRadius: 14,
                  padding: 18,
                  marginBottom: 20,
                  fontSize: 13.5,
                }}
              >
                <div style={{ fontWeight: 700, marginBottom: 10, color: 'var(--text-ink)' }}>
                  Ringkasan Pesanan
                </div>
                {completedOrder.items.map((item, idx) => (
                  <div
                    key={idx}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      padding: '6px 0',
                      borderTop: idx === 0 ? 'none' : '1px solid var(--border-hairline)',
                    }}
                  >
                    <span>
                      {item.name}
                      {item.variant ? ` (${item.variant})` : ''} × {item.qty}
                    </span>
                    <strong>
                      {item.price !== null ? formatRupiah(item.price * item.qty) : 'Tanya Admin'}
                    </strong>
                  </div>
                ))}
                <div
                  style={{
                    marginTop: 10,
                    paddingTop: 10,
                    borderTop: '1px solid var(--border-hairline)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: 15,
                    fontWeight: 700,
                    color: 'var(--accent-forest)',
                  }}
                >
                  <span>Total Pembayaran</span>
                  <span>{formatRupiah(completedOrder.total)}</span>
                </div>
                {completedOrder.shippingAddress && (
                  <div
                    style={{
                      marginTop: 12,
                      paddingTop: 10,
                      borderTop: '1px solid var(--border-hairline)',
                      fontSize: 12.5,
                      color: 'var(--muted-slate)',
                    }}
                  >
                    <div>
                      <strong>Penerima:</strong> {completedOrder.recipientName} (
                      {completedOrder.recipientWhatsapp})
                    </div>
                    <div>
                      <strong>Alamat:</strong> {completedOrder.shippingAddress}
                    </div>
                    <div>
                      <strong>Pengiriman:</strong> {completedOrder.shippingMethod}
                    </div>
                  </div>
                )}
              </div>

              <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="btn-forest"
                  style={{ height: 44, padding: '0 20px', fontSize: 13.5 }}
                  onClick={() =>
                    window.open(
                      buildWhatsAppUrl(buildOrderMessage(completedOrder)),
                      '_blank',
                      'noopener,noreferrer'
                    )
                  }
                >
                  <MessageCircle size={16} />
                  <span>Konfirmasi Pesanan via WhatsApp</span>
                </button>
                <Link
                  to="/shop"
                  className="btn-pill-outline"
                  style={{ height: 44, padding: '0 20px', fontSize: 13.5 }}
                >
                  Kembali Belanja
                </Link>
                {user && (
                  <button
                    type="button"
                    className="btn-outline"
                    style={{ height: 44, padding: '0 18px', fontSize: 13 }}
                    onClick={() => setAccountModalOpen(true)}
                  >
                    Lacak Pesanan Saya
                  </button>
                )}
              </div>
            </div>
          ) : enrichedCart.length === 0 ? (
            <div className="cart-card" style={{ maxWidth: 560, margin: '0 auto', textAlign: 'center', padding: 40 }}>
              <ShoppingBag size={36} color="var(--muted-slate)" style={{ margin: '0 auto 12px' }} />
              <h2 className="font-display" style={{ fontSize: 28, margin: '0 0 8px' }}>
                Keranjang Anda masih kosong
              </h2>
              <p style={{ color: 'var(--muted-slate)', fontSize: 14, margin: '0 0 20px' }}>
                Jelajahi Kopi 100% Robusta (200g) dan perlengkapan seduh harian Calanande.
              </p>
              <Link
                to="/shop"
                className="btn-forest"
                style={{ height: 44, padding: '0 24px', fontSize: 13.5 }}
              >
                Lihat Katalog Produk
              </Link>
            </div>
          ) : (
            <div className="cart-split">
              {/* Left Column */}
              <div>
                <div className="cart-account-bar">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13 }}>
                    <User size={16} color="var(--accent-forest)" />
                    {user ? (
                      <span>
                        Masuk sebagai <strong>{user.name}</strong> ·{' '}
                        {user.address || 'Alamat belum diatur'}
                      </span>
                    ) : (
                      <span>
                        Sudah pernah pesan? Masuk untuk isi alamat otomatis &amp; lacak pesanan.
                      </span>
                    )}
                  </div>
                  {user ? (
                    <button
                      type="button"
                      onClick={() => setAccountModalOpen(true)}
                      className="btn-outline"
                      style={{ height: 32, padding: '0 12px', fontSize: 12 }}
                    >
                      Kelola Profil
                    </button>
                  ) : (
                    <Link
                      to="/login"
                      className="btn-forest"
                      style={{ height: 32, padding: '0 14px', fontSize: 12 }}
                    >
                      Masuk Akun
                    </Link>
                  )}
                </div>

                {/* Items Card */}
                <div className="cart-card">
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: 14,
                    }}
                  >
                    <h2 style={{ margin: 0, fontSize: 16, fontWeight: 700 }}>
                      Produk di Keranjang ({cartCount})
                    </h2>
                    <button
                      type="button"
                      onClick={clearCart}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: 'var(--muted-slate)',
                        fontSize: 12.5,
                      }}
                    >
                      Hapus semua
                    </button>
                  </div>

                  {enrichedCart.map((item) => (
                    <div key={item.key} className="cart-item-row">
                      <div style={{ display: 'flex', alignItems: 'center', gap: 14, flex: 1 }}>
                        <Link to={`/product/${item.product.slug}`} className="cart-item-thumb">
                          {item.product.images[0] ? (
                            <img src={item.product.images[0]} alt={item.product.name} />
                          ) : (
                            <ProductVisual type={item.product.placeholderIcon} size="sm" />
                          )}
                        </Link>
                        <div>
                          <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--gold-meta)' }}>
                            {item.product.categoryMeta}
                            {item.variantLabel ? ` · ${item.variantLabel}` : ''}
                          </div>
                          <Link
                            to={`/product/${item.product.slug}`}
                            style={{ fontSize: 15, fontWeight: 700, display: 'block', margin: '2px 0' }}
                          >
                            {item.product.name}
                          </Link>
                          <div
                            style={{
                              fontSize: item.product.price !== null ? 14 : 12.5,
                              fontWeight: 700,
                              color:
                                item.product.price !== null
                                  ? 'var(--accent-forest)'
                                  : 'var(--gold-meta)',
                            }}
                          >
                            {formatRupiah(item.product.price)}
                          </div>
                        </div>
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div className="qty-stepper" style={{ height: 36, width: 88 }}>
                          <button
                            type="button"
                            onClick={() => updateQty(item.key, -1)}
                            aria-label="Kurangi jumlah"
                          >
                            <Minus size={13} />
                          </button>
                          <span style={{ fontSize: 13 }}>{item.qty}</span>
                          <button
                            type="button"
                            onClick={() => updateQty(item.key, 1)}
                            aria-label="Tambah jumlah"
                          >
                            <Plus size={13} />
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.key)}
                          aria-label={`Hapus ${item.product.name}`}
                          style={{
                            background: 'none',
                            border: 'none',
                            color: 'var(--muted-slate)',
                            padding: 6,
                          }}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  ))}

                  <div
                    style={{
                      marginTop: 8,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      backgroundColor: 'var(--bg-ivory)',
                      border: '1px solid var(--border-hairline)',
                      borderRadius: 10,
                      padding: '8px 12px',
                    }}
                  >
                    <Pencil size={14} color="var(--muted-slate)" />
                    <input
                      type="text"
                      value={orderNote}
                      onChange={(e) => setOrderNote(e.target.value)}
                      placeholder="Catatan pesanan (mis. ucapan hadiah atau permintaan pengemasan)..."
                      aria-label="Catatan pesanan"
                      style={{
                        border: 'none',
                        background: 'transparent',
                        outline: 'none',
                        width: '100%',
                        fontSize: 12.5,
                        color: 'var(--text-ink)',
                      }}
                    />
                  </div>
                </div>

                {/* Recipient & Shipping Address Card */}
                <div className="cart-card">
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      marginBottom: 14,
                    }}
                  >
                    <MapPin size={17} color="var(--accent-forest)" />
                    <h2 style={{ margin: 0, fontSize: 16, fontWeight: 700 }}>
                      Data Penerima &amp; Alamat Pengiriman
                    </h2>
                  </div>

                  <div className="ship-options-grid" style={{ marginBottom: 12 }}>
                    <div className="form-field" style={{ marginBottom: 0 }}>
                      <label htmlFor="checkout-name" className="form-label">
                        Nama Penerima
                      </label>
                      <input
                        id="checkout-name"
                        type="text"
                        className="form-input"
                        value={recipientName ?? user?.name ?? ''}
                        onChange={(e) => setRecipientName(e.target.value)}
                        placeholder={user?.name || 'Nama lengkap penerima'}
                      />
                    </div>
                    <div className="form-field" style={{ marginBottom: 0 }}>
                      <label htmlFor="checkout-wa" className="form-label">
                        Nomor WhatsApp
                      </label>
                      <input
                        id="checkout-wa"
                        type="tel"
                        className="form-input"
                        value={recipientWhatsapp ?? user?.whatsapp ?? ''}
                        onChange={(e) => setRecipientWhatsapp(e.target.value)}
                        placeholder={user?.whatsapp || '0812xxxxxxxx'}
                      />
                    </div>
                  </div>

                  <div className="form-field" style={{ marginBottom: 0 }}>
                    <label htmlFor="checkout-address" className="form-label">
                      Alamat Pengiriman Lengkap
                    </label>
                    <input
                      id="checkout-address"
                      type="text"
                      className="form-input"
                      value={shippingAddress ?? user?.address ?? ''}
                      onChange={(e) => setShippingAddress(e.target.value)}
                      placeholder={user?.address || 'Jalan, nomor rumah, kecamatan, kota, kode pos'}
                    />
                  </div>
                </div>

                {/* Shipping & Payment Card */}
                <div className="cart-card">
                  <h2 style={{ margin: '0 0 14px', fontSize: 16, fontWeight: 700 }}>
                    Pengiriman &amp; Metode Pembayaran
                  </h2>

                  <div className="ship-options-grid">
                    <button
                      type="button"
                      onClick={() => setShipping('reguler')}
                      className={`ship-opt ${shipping === 'reguler' ? 'ship-opt--active' : ''}`}
                    >
                      <Truck size={18} color="var(--accent-forest)" style={{ flexShrink: 0, marginTop: 2 }} />
                      <div>
                        <div style={{ fontSize: 13, fontWeight: 700 }}>
                          Pengiriman Reguler (2–3 hari)
                        </div>
                        <div style={{ fontSize: 12, color: 'var(--muted-slate)' }}>
                          Estimasi ongkir Rp 15.000
                        </div>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setShipping('instan')}
                      className={`ship-opt ${shipping === 'instan' ? 'ship-opt--active' : ''}`}
                    >
                      <Zap size={18} color="var(--accent-forest)" style={{ flexShrink: 0, marginTop: 2 }} />
                      <div>
                        <div style={{ fontSize: 13, fontWeight: 700 }}>Same Day / Kurir Instan</div>
                        <div style={{ fontSize: 12, color: 'var(--muted-slate)' }}>
                          Estimasi ongkir Rp 25.000
                        </div>
                      </div>
                    </button>
                  </div>

                  <div className="pay-pills">
                    {(['QRIS', 'Transfer Bank (VA)', 'Bayar via WhatsApp'] as const).map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setPayment(m)}
                        className={`pay-pill ${payment === m ? 'pay-pill--active' : ''}`}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Upsell Strip */}
                <div className="upsell-strip">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <img
                      src={robusta.images[0]}
                      alt={robusta.name}
                      style={{
                        width: 52,
                        height: 52,
                        borderRadius: 10,
                        objectFit: 'cover',
                        border: '1px solid var(--border-hairline)',
                      }}
                    />
                    <div>
                      <div style={{ fontSize: 13.5, fontWeight: 700 }}>
                        Sekalian tambah {robusta.name}?
                      </div>
                      <div style={{ fontSize: 12, color: 'var(--muted-slate)' }}>
                        Light / Medium / Dark Roast · Halal {SITE_CONFIG.halalId}
                      </div>
                    </div>
                  </div>
                  <Link
                    to={`/product/${robusta.slug}`}
                    className="btn-outline"
                    style={{ height: 32, padding: '0 14px', fontSize: 12, fontWeight: 600, color: 'var(--accent-forest)' }}
                  >
                    + Lihat Detail
                  </Link>
                </div>
              </div>

              {/* Right Column: Summary Card */}
              <div className="cart-card" style={{ position: 'sticky', top: 96 }}>
                <h2 className="font-display" style={{ fontSize: 26, margin: '0 0 16px' }}>
                  Ringkasan Pembelian
                </h2>

                <form onSubmit={handleApplyPromo} style={{ display: 'flex', gap: 8, marginBottom: 10 }}>
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="Kode promo (cth. SEDUHSERU)"
                    aria-label="Kode promo"
                    className="form-input"
                    style={{ height: 36, fontSize: 12.5 }}
                  />
                  <button
                    type="submit"
                    style={{
                      height: 36,
                      padding: '0 14px',
                      borderRadius: 10,
                      backgroundColor: 'var(--surface-stone)',
                      border: '1px solid var(--border-hairline)',
                      fontSize: 12.5,
                      fontWeight: 600,
                      flexShrink: 0,
                    }}
                  >
                    Pakai
                  </button>
                </form>

                {appliedPromo ? (
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      backgroundColor: 'var(--accent-soft-sage)',
                      border: '1px solid var(--border-sage)',
                      borderRadius: 8,
                      padding: '6px 10px',
                      fontSize: 12,
                      color: 'var(--accent-forest)',
                      marginBottom: 14,
                    }}
                  >
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontWeight: 600 }}>
                      <Tag size={13} />
                      {appliedPromo} · {SITE_CONFIG.promoCodes[appliedPromo].label}
                    </span>
                    <button
                      type="button"
                      onClick={() => setAppliedPromo(null)}
                      aria-label="Hapus kode promo"
                      style={{
                        background: 'none',
                        border: 'none',
                        padding: 2,
                        display: 'inline-flex',
                        color: 'var(--accent-forest)',
                      }}
                    >
                      <X size={14} />
                    </button>
                  </div>
                ) : (
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 16 }}>
                    {(Object.keys(SITE_CONFIG.promoCodes) as Array<keyof typeof SITE_CONFIG.promoCodes>).map(
                      (code) => (
                        <button
                          key={code}
                          type="button"
                          onClick={() => applyPromoCode(code)}
                          style={{
                            fontSize: 11,
                            fontWeight: 600,
                            padding: '3px 9px',
                            borderRadius: 999,
                            border: '1px dashed var(--border-sage)',
                            backgroundColor: 'var(--bg-ivory)',
                            color: 'var(--accent-forest)',
                          }}
                        >
                          Pakai {code}
                        </button>
                      )
                    )}
                  </div>
                )}

                <div
                  style={{
                    borderTop: '1px solid var(--border-hairline)',
                    borderBottom: '1px solid var(--border-hairline)',
                    padding: '14px 0',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 10,
                    fontSize: 13,
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: 'var(--muted-slate)' }}>
                      Subtotal ({cartCount} produk)
                    </span>
                    <strong>{formatRupiah(subtotalConfirmed)}</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: 'var(--muted-slate)' }}>Estimasi Pengiriman</span>
                    <strong>{formatRupiah(shippingCost)}</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: 'var(--muted-slate)' }}>
                      Diskon {appliedPromo ? `(${appliedPromo})` : ''}
                    </span>
                    <span
                      style={{
                        color: discount > 0 ? 'var(--accent-forest)' : 'var(--muted-slate)',
                        fontWeight: 600,
                      }}
                    >
                      {discount > 0 ? `-${formatRupiah(discount)}` : 'Rp 0'}
                    </span>
                  </div>
                </div>

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '16px 0 18px',
                  }}
                >
                  <span style={{ fontSize: 15, fontWeight: 700 }}>Total Pembayaran</span>
                  <span style={{ fontSize: 22, fontWeight: 800, color: 'var(--accent-forest)' }}>
                    {formatRupiah(total)}
                  </span>
                </div>

                {hasUnconfirmedItem && (
                  <p style={{ fontSize: 11.5, color: 'var(--gold-meta)', margin: '0 0 12px' }}>
                    * Termasuk produk yang harganya akan dikonfirmasi admin saat verifikasi WhatsApp.
                  </p>
                )}

                {checkoutError && (
                  <p style={{ color: '#b42318', fontSize: 12.5, margin: '0 0 12px' }}>
                    {checkoutError}
                  </p>
                )}

                <button
                  type="button"
                  onClick={handleConfirmPayment}
                  className="btn-forest"
                  style={{ width: '100%', height: 48, fontSize: 14, marginBottom: 10 }}
                >
                  <ShieldCheck size={17} />
                  <span>Buat Pesanan &amp; Lanjut Bayar</span>
                </button>

                <button
                  type="button"
                  onClick={handleCheckoutWhatsApp}
                  className="btn-pill-outline"
                  style={{ width: '100%', height: 44, fontSize: 13, marginBottom: 12 }}
                >
                  <MessageCircle size={16} color="var(--accent-forest)" />
                  <span>Checkout Cepat via WhatsApp</span>
                </button>

                <p
                  style={{
                    fontSize: 11.5,
                    color: 'var(--muted-slate)',
                    textAlign: 'center',
                    margin: 0,
                  }}
                >
                  Pesanan Anda tersimpan otomatis dan dapat dikonfirmasi via WhatsApp resmi.
                </p>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
