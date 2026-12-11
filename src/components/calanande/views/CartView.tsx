'use client';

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
import { useMemo, useState } from 'react';
import { toast } from 'sonner';

import {
  buildWhatsAppUrl,
  CALANANDE_CONFIG,
  formatRupiah,
  type PromoCodeKey,
} from '@/config/calanande';
import { useHydrated } from '@/hooks/use-hydrated';
import { Link } from '@/i18n/navigation';
import { cn } from '@/lib/cn';
import { type StoredOrder, useStorefrontStore } from '@/stores';
import type { ProductVO } from '@/types/value-objects';

import { ProductVisual } from '../ProductVisual';

export function CartView({ products }: { products: readonly ProductVO[] }) {
  const hydrated = useHydrated();
  const cart = useStorefrontStore((s) => s.cart);
  const updateQty = useStorefrontStore((s) => s.updateQty);
  const removeFromCart = useStorefrontStore((s) => s.removeFromCart);
  const clearCart = useStorefrontStore((s) => s.clearCart);
  const user = useStorefrontStore((s) => s.user);
  const setAccountModalOpen = useStorefrontStore((s) => s.setAccountModalOpen);
  const placeOrder = useStorefrontStore((s) => s.placeOrder);

  const activeCart = useMemo(() => (hydrated ? cart : []), [hydrated, cart]);
  const activeUser = hydrated ? user : null;
  const cartCount = activeCart.reduce((sum, i) => sum + i.qty, 0);

  const [recipientName, setRecipientName] = useState<string | null>(null);
  const [recipientWhatsapp, setRecipientWhatsapp] = useState<string | null>(null);
  const [shippingAddress, setShippingAddress] = useState<string | null>(null);
  const [orderNote, setOrderNote] = useState('');
  const [shipping, setShipping] = useState<'reguler' | 'instan'>('reguler');
  const [payment, setPayment] = useState<'QRIS' | 'Transfer Bank (VA)' | 'Bayar via WhatsApp'>(
    'QRIS',
  );
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<PromoCodeKey | null>(null);
  const [checkoutError, setCheckoutError] = useState('');
  const [completedOrder, setCompletedOrder] = useState<StoredOrder | null>(null);

  const enrichedCart = useMemo(() => {
    return activeCart
      .map((item) => {
        const product = products.find(
          (p) => p.slug === item.productSlug || p.id === item.productId,
        );
        if (!product) return null;
        return { ...item, product };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);
  }, [activeCart, products]);

  const subtotalConfirmed = useMemo(() => {
    return enrichedCart.reduce(
      (sum, item) => sum + (item.product.price ? item.product.price * item.qty : 0),
      0,
    );
  }, [enrichedCart]);

  const hasUnconfirmedItem = enrichedCart.some((i) => i.product.price === null);
  const shippingCost = enrichedCart.length === 0 ? 0 : shipping === 'reguler' ? 15000 : 25000;

  const discount = useMemo(() => {
    if (!appliedPromo) return 0;
    const promo = CALANANDE_CONFIG.promoCodes[appliedPromo];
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
      toast.success(`Kode promo ${code} (${CALANANDE_CONFIG.promoCodes[code].label}) diterapkan!`);
    } else {
      toast.error('Kode promo tidak valid. Coba: SEDUHSERU atau CALANANDE10');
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
        }`,
    );
    return [
      ord.id
        ? `Halo ${CALANANDE_CONFIG.brandName}, saya ingin konfirmasi Pesanan #${ord.id}:`
        : `Halo ${CALANANDE_CONFIG.brandName}, saya ingin checkout pesanan:`,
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

  const resolvedName = (recipientName ?? activeUser?.name ?? '').trim();
  const resolvedWa = (recipientWhatsapp ?? activeUser?.whatsapp ?? '').trim();
  const resolvedAddress = (shippingAddress ?? activeUser?.address ?? '').trim();

  const handleCheckoutWhatsApp = () => {
    const shippingLabel =
      shipping === 'reguler' ? 'Pengiriman Reguler (2–3 hari)' : 'Same Day / Kurir Instan';
    const msg = buildOrderMessage({
      items: enrichedCart.map((i) => ({
        name: i.product.name,
        ...(i.variantLabel ? { variant: i.variantLabel } : {}),
        qty: i.qty,
        price: i.product.price,
      })),
      shippingMethod: shippingLabel,
      shippingCost,
      paymentMethod: payment,
      discount,
      total,
      ...(orderNote.trim() ? { note: orderNote.trim() } : {}),
      ...(resolvedName ? { recipientName: resolvedName } : {}),
      ...(resolvedWa ? { recipientWhatsapp: resolvedWa } : {}),
      ...(resolvedAddress ? { shippingAddress: resolvedAddress } : {}),
    });
    window.open(buildWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
  };

  const handleConfirmPayment = () => {
    if (enrichedCart.length === 0) return;
    if (!resolvedName || !resolvedWa || !resolvedAddress) {
      setCheckoutError(
        'Lengkapi nama penerima, nomor WhatsApp, dan alamat pengiriman sebelum melanjutkan.',
      );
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
        ...(i.variantLabel ? { variant: i.variantLabel } : {}),
        qty: i.qty,
        price: i.product.price,
      })),
      shippingMethod: shippingLabel,
      shippingCost,
      paymentMethod: payment,
      discount,
      total,
      ...(orderNote.trim() ? { note: orderNote.trim() } : {}),
      recipientName: resolvedName,
      recipientWhatsapp: resolvedWa,
      shippingAddress: resolvedAddress,
    });
    setCompletedOrder(ord);
    toast.success(`Pesanan #${ord.id} berhasil dibuat!`);
  };

  const robusta = products[0];

  return (
    <main>
      <section className="bg-surface border-border border-b py-7">
        <div className="container-page">
          <div className="text-foreground-muted mb-2 text-[12.5px]">
            <Link href="/shop" className="hover:text-primary">
              Shop
            </Link>{' '}
            &nbsp;/&nbsp; Keranjang &amp; Pembelian
          </div>
          <h1 className="font-display mb-2 text-[32px] leading-[1.1] lg:text-[40px]">
            Keranjang belanja Anda.
          </h1>
          <p className="text-foreground-muted m-0 max-w-[680px] text-[15px] leading-relaxed">
            Periksa daftar produk, lengkapi alamat pengiriman, dan pilih metode pembayaran sebelum
            konfirmasi pesanan.
          </p>
        </div>
      </section>

      <section className="bg-background py-7 pb-10 sm:py-12 sm:pb-16">
        <div className="container-page">
          {completedOrder ? (
            <div className="bg-card border-border mx-auto max-w-[680px] rounded-2xl border p-6 shadow-xs sm:p-8">
              <div className="mb-6 text-center">
                <div className="bg-sage mx-auto mb-3.5 flex size-14 items-center justify-center rounded-full">
                  <CheckCircle2 size={28} className="text-primary" />
                </div>
                <h2 className="font-display mb-2 text-[30px]">
                  Pesanan #{completedOrder.id} Dibuat
                </h2>
                <p className="text-foreground-muted m-0 text-sm">
                  Status: <strong>{completedOrder.status}</strong> · Metode pembayaran{' '}
                  <strong>{completedOrder.paymentMethod}</strong>
                </p>
              </div>

              <div className="bg-background border-border mb-5 rounded-[14px] border p-4.5 text-[13.5px]">
                <div className="text-foreground mb-2.5 font-bold">Ringkasan Pesanan</div>
                {completedOrder.items.map((item, idx) => (
                  <div
                    key={idx}
                    className={cn(
                      'flex justify-between py-1.5',
                      idx > 0 && 'border-border border-t',
                    )}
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
                <div className="border-border text-primary mt-2.5 flex justify-between border-t pt-2.5 text-[15px] font-bold">
                  <span>Total Pembayaran</span>
                  <span>{formatRupiah(completedOrder.total)}</span>
                </div>
                {completedOrder.shippingAddress && (
                  <div className="border-border text-foreground-muted mt-3 border-t pt-2.5 text-[12.5px]">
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

              <div className="flex flex-wrap justify-center gap-2.5">
                <button
                  type="button"
                  onClick={() =>
                    window.open(
                      buildWhatsAppUrl(buildOrderMessage(completedOrder)),
                      '_blank',
                      'noopener,noreferrer',
                    )
                  }
                  className="bg-primary text-primary-foreground border-primary hover:bg-primary-hover inline-flex h-11 items-center gap-2 rounded-full border px-5 text-[13.5px] font-semibold"
                >
                  <MessageCircle size={16} />
                  <span>Konfirmasi Pesanan via WhatsApp</span>
                </button>
                <Link
                  href="/shop"
                  className="bg-card border-border text-foreground hover:border-primary inline-flex h-11 items-center rounded-full border px-5 text-[13.5px] font-medium"
                >
                  Kembali Belanja
                </Link>
                {activeUser && (
                  <button
                    type="button"
                    onClick={() => setAccountModalOpen(true)}
                    className="bg-card border-border text-foreground hover:border-primary inline-flex h-11 items-center rounded-lg border px-4.5 text-[13px] font-medium"
                  >
                    Lacak Pesanan Saya
                  </button>
                )}
              </div>
            </div>
          ) : enrichedCart.length === 0 ? (
            <div className="bg-card border-border mx-auto max-w-[560px] rounded-2xl border p-10 text-center shadow-xs">
              <ShoppingBag size={36} className="text-foreground-muted mx-auto mb-3" />
              <h2 className="font-display mb-2 text-[28px]">Keranjang Anda masih kosong</h2>
              <p className="text-foreground-muted mb-5 text-sm">
                Jelajahi Kopi 100% Robusta (200g) dan perlengkapan seduh harian Calanande.
              </p>
              <Link
                href="/shop"
                className="bg-primary text-primary-foreground inline-flex h-11 items-center rounded-full px-6 text-[13.5px] font-semibold"
              >
                Lihat Katalog Produk
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-[1fr_420px] lg:gap-9">
              {/* Left Column */}
              <div>
                <div className="bg-sage border-border-sage mb-5 flex flex-wrap items-center justify-between gap-3.5 rounded-xl border px-4.5 py-3.5">
                  <div className="flex items-center gap-2.5 text-[13px]">
                    <User size={16} className="text-primary shrink-0" />
                    {activeUser ? (
                      <span>
                        Masuk sebagai <strong>{activeUser.name}</strong> ·{' '}
                        {activeUser.address || 'Alamat belum diatur'}
                      </span>
                    ) : (
                      <span>
                        Sudah pernah pesan? Masuk untuk isi alamat otomatis &amp; lacak pesanan.
                      </span>
                    )}
                  </div>
                  {activeUser ? (
                    <button
                      type="button"
                      onClick={() => setAccountModalOpen(true)}
                      className="bg-card border-border text-foreground inline-flex h-8 items-center rounded-lg border px-3 text-xs font-medium"
                    >
                      Kelola Profil
                    </button>
                  ) : (
                    <Link
                      href="/login"
                      className="bg-primary text-primary-foreground inline-flex h-8 items-center rounded-full px-3.5 text-xs font-semibold"
                    >
                      Masuk Akun
                    </Link>
                  )}
                </div>

                <div className="bg-card border-border mb-5 rounded-2xl border p-4.5 shadow-xs sm:p-6">
                  <div className="mb-3.5 flex items-center justify-between">
                    <h2 className="m-0 text-base font-bold">Produk di Keranjang ({cartCount})</h2>
                    <button
                      type="button"
                      onClick={clearCart}
                      className="text-foreground-muted border-none bg-transparent text-[12.5px]"
                    >
                      Hapus semua
                    </button>
                  </div>

                  {enrichedCart.map((item) => {
                    const thumb = item.product.images[0];
                    return (
                      <div
                        key={item.key}
                        className="border-border flex flex-wrap items-center justify-between gap-4 border-t py-4 sm:flex-nowrap"
                      >
                        <div className="flex flex-1 items-center gap-3.5">
                          <Link
                            href={`/product/${item.product.slug}`}
                            className="bg-surface border-border flex size-[68px] shrink-0 items-center justify-center overflow-hidden rounded-lg border sm:size-20"
                          >
                            {thumb ? (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img
                                src={thumb.url}
                                alt={thumb.alt}
                                className="size-full object-cover"
                              />
                            ) : (
                              <ProductVisual type={item.product.placeholderIcon} size="sm" />
                            )}
                          </Link>
                          <div>
                            <div className="text-gold-meta text-[11px] font-semibold">
                              {item.product.categoryMeta}
                              {item.variantLabel ? ` · ${item.variantLabel}` : ''}
                            </div>
                            <Link
                              href={`/product/${item.product.slug}`}
                              className="my-0.5 block text-[15px] font-bold"
                            >
                              {item.product.name}
                            </Link>
                            <div
                              className={cn(
                                'font-bold',
                                item.product.price !== null
                                  ? 'text-primary text-sm'
                                  : 'text-gold-meta text-[12.5px]',
                              )}
                            >
                              {formatRupiah(item.product.price)}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-2.5">
                          <div className="border-border bg-background flex h-9 w-[88px] items-center justify-between rounded-full border px-2">
                            <button
                              type="button"
                              onClick={() => updateQty(item.key, -1)}
                              aria-label="Kurangi jumlah"
                              className="text-foreground inline-flex size-6 items-center justify-center rounded-full border-none bg-transparent"
                            >
                              <Minus size={13} />
                            </button>
                            <span className="text-[13px] font-bold">{item.qty}</span>
                            <button
                              type="button"
                              onClick={() => updateQty(item.key, 1)}
                              aria-label="Tambah jumlah"
                              className="text-foreground inline-flex size-6 items-center justify-center rounded-full border-none bg-transparent"
                            >
                              <Plus size={13} />
                            </button>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.key)}
                            aria-label={`Hapus ${item.product.name}`}
                            className="text-foreground-muted border-none bg-transparent p-1.5"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                    );
                  })}

                  <div className="bg-background border-border mt-2 flex items-center gap-2 rounded-lg border px-3 py-2">
                    <Pencil size={14} className="text-foreground-muted shrink-0" />
                    <input
                      type="text"
                      value={orderNote}
                      onChange={(e) => setOrderNote(e.target.value)}
                      placeholder="Catatan pesanan (mis. ucapan hadiah atau permintaan pengemasan)..."
                      aria-label="Catatan pesanan"
                      className="text-foreground w-full border-none bg-transparent text-[12.5px] outline-none"
                    />
                  </div>
                </div>

                {/* Recipient & Shipping Address Card */}
                <div className="bg-card border-border mb-5 rounded-2xl border p-4.5 shadow-xs sm:p-6">
                  <div className="mb-3.5 flex items-center gap-2">
                    <MapPin size={17} className="text-primary" />
                    <h2 className="m-0 text-base font-bold">
                      Data Penerima &amp; Alamat Pengiriman
                    </h2>
                  </div>

                  <div className="mb-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="checkout-name"
                        className="text-foreground text-[13px] font-semibold"
                      >
                        Nama Penerima
                      </label>
                      <input
                        id="checkout-name"
                        type="text"
                        value={recipientName ?? activeUser?.name ?? ''}
                        onChange={(e) => setRecipientName(e.target.value)}
                        placeholder={activeUser?.name || 'Nama lengkap penerima'}
                        className="border-border bg-background text-foreground focus:border-primary focus:bg-card h-[43px] w-full rounded-lg border px-3.5 text-[13.5px] outline-none"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="checkout-wa"
                        className="text-foreground text-[13px] font-semibold"
                      >
                        Nomor WhatsApp
                      </label>
                      <input
                        id="checkout-wa"
                        type="tel"
                        value={recipientWhatsapp ?? activeUser?.whatsapp ?? ''}
                        onChange={(e) => setRecipientWhatsapp(e.target.value)}
                        placeholder={activeUser?.whatsapp || '0812xxxxxxxx'}
                        className="border-border bg-background text-foreground focus:border-primary focus:bg-card h-[43px] w-full rounded-lg border px-3.5 text-[13.5px] outline-none"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="checkout-address"
                      className="text-foreground text-[13px] font-semibold"
                    >
                      Alamat Pengiriman Lengkap
                    </label>
                    <input
                      id="checkout-address"
                      type="text"
                      value={shippingAddress ?? activeUser?.address ?? ''}
                      onChange={(e) => setShippingAddress(e.target.value)}
                      placeholder={
                        activeUser?.address || 'Jalan, nomor rumah, kecamatan, kota, kode pos'
                      }
                      className="border-border bg-background text-foreground focus:border-primary focus:bg-card h-[43px] w-full rounded-lg border px-3.5 text-[13.5px] outline-none"
                    />
                  </div>
                </div>

                {/* Shipping & Payment Card */}
                <div className="bg-card border-border mb-5 rounded-2xl border p-4.5 shadow-xs sm:p-6">
                  <h2 className="mb-3.5 text-base font-bold">Pengiriman &amp; Metode Pembayaran</h2>

                  <div className="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={() => setShipping('reguler')}
                      className={cn(
                        'flex items-start gap-2.5 rounded-lg border px-3.5 py-3 text-left transition-colors',
                        shipping === 'reguler'
                          ? 'bg-sage border-primary'
                          : 'bg-background border-border',
                      )}
                    >
                      <Truck size={18} className="text-primary mt-0.5 shrink-0" />
                      <div>
                        <div className="text-[13px] font-bold">Pengiriman Reguler (2–3 hari)</div>
                        <div className="text-foreground-muted text-xs">
                          Estimasi ongkir Rp 15.000
                        </div>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setShipping('instan')}
                      className={cn(
                        'flex items-start gap-2.5 rounded-lg border px-3.5 py-3 text-left transition-colors',
                        shipping === 'instan'
                          ? 'bg-sage border-primary'
                          : 'bg-background border-border',
                      )}
                    >
                      <Zap size={18} className="text-primary mt-0.5 shrink-0" />
                      <div>
                        <div className="text-[13px] font-bold">Same Day / Kurir Instan</div>
                        <div className="text-foreground-muted text-xs">
                          Estimasi ongkir Rp 25.000
                        </div>
                      </div>
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {(['QRIS', 'Transfer Bank (VA)', 'Bayar via WhatsApp'] as const).map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setPayment(m)}
                        className={cn(
                          'h-8 rounded-full border px-3.5 text-[12.5px] transition-colors',
                          payment === m
                            ? 'bg-sage border-primary text-primary font-semibold'
                            : 'bg-background border-border text-foreground font-medium',
                        )}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Upsell Strip */}
                {robusta && (
                  <div className="bg-surface border-border flex flex-wrap items-center justify-between gap-3.5 rounded-xl border px-4.5 py-3.5">
                    <div className="flex items-center gap-3">
                      {robusta.images[0] && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={robusta.images[0].url}
                          alt={robusta.name}
                          className="border-border size-13 rounded-lg border object-cover"
                        />
                      )}
                      <div>
                        <div className="text-[13.5px] font-bold">
                          Sekalian tambah {robusta.name}?
                        </div>
                        <div className="text-foreground-muted text-xs">
                          Light / Medium / Dark Roast · Halal {CALANANDE_CONFIG.halalId}
                        </div>
                      </div>
                    </div>
                    <Link
                      href={`/product/${robusta.slug}`}
                      className="bg-card border-border text-primary hover:border-primary inline-flex h-8 items-center rounded-lg border px-3.5 text-xs font-semibold"
                    >
                      + Lihat Detail
                    </Link>
                  </div>
                )}
              </div>

              {/* Right Column: Summary Card */}
              <div className="bg-card border-border rounded-2xl border p-4.5 shadow-xs sm:p-6 lg:sticky lg:top-24">
                <h2 className="font-display mb-4 text-[26px]">Ringkasan Pembelian</h2>

                <form onSubmit={handleApplyPromo} className="mb-2.5 flex gap-2">
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="Kode promo (cth. SEDUHSERU)"
                    aria-label="Kode promo"
                    className="border-border bg-background text-foreground h-9 flex-1 rounded-lg border px-3 text-[12.5px] outline-none"
                  />
                  <button
                    type="submit"
                    className="bg-surface border-border text-foreground h-9 shrink-0 rounded-lg border px-3.5 text-[12.5px] font-semibold"
                  >
                    Pakai
                  </button>
                </form>

                {appliedPromo ? (
                  <div className="bg-sage border-border-sage text-primary mb-3.5 flex items-center justify-between rounded-lg border px-2.5 py-1.5 text-xs">
                    <span className="inline-flex items-center gap-1.5 font-semibold">
                      <Tag size={13} />
                      {appliedPromo} · {CALANANDE_CONFIG.promoCodes[appliedPromo].label}
                    </span>
                    <button
                      type="button"
                      onClick={() => setAppliedPromo(null)}
                      aria-label="Hapus kode promo"
                      className="text-primary inline-flex border-none bg-transparent p-0.5"
                    >
                      <X size={14} />
                    </button>
                  </div>
                ) : (
                  <div className="mb-4 flex flex-wrap gap-1.5">
                    {(Object.keys(CALANANDE_CONFIG.promoCodes) as PromoCodeKey[]).map((code) => (
                      <button
                        key={code}
                        type="button"
                        onClick={() => applyPromoCode(code)}
                        className="border-border-sage bg-background text-primary rounded-full border border-dashed px-2.5 py-0.5 text-[11px] font-semibold"
                      >
                        Pakai {code}
                      </button>
                    ))}
                  </div>
                )}

                <div className="border-border flex flex-col gap-2.5 border-y py-3.5 text-[13px]">
                  <div className="flex justify-between">
                    <span className="text-foreground-muted">Subtotal ({cartCount} produk)</span>
                    <strong>{formatRupiah(subtotalConfirmed)}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-foreground-muted">Estimasi Pengiriman</span>
                    <strong>{formatRupiah(shippingCost)}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-foreground-muted">
                      Diskon {appliedPromo ? `(${appliedPromo})` : ''}
                    </span>
                    <span className="text-primary font-semibold">
                      {discount > 0 ? `-${formatRupiah(discount)}` : 'Rp 0'}
                    </span>
                  </div>
                </div>

                {hasUnconfirmedItem && (
                  <div className="bg-surface border-border text-gold-meta mt-3 rounded-lg border p-2.5 text-xs">
                    Catatan: Ada produk bertarif &ldquo;Tanya Admin (WA)&rdquo; yang harganya akan
                    dikonfirmasi admin sebelum pembayaran final.
                  </div>
                )}

                <div className="my-4 flex items-baseline justify-between">
                  <span className="text-sm font-bold">Total Estimasi</span>
                  <span className="text-primary text-[22px] font-extrabold">
                    {formatRupiah(total)}
                  </span>
                </div>

                {checkoutError && (
                  <p className="text-destructive mb-2.5 text-xs">{checkoutError}</p>
                )}

                <button
                  type="button"
                  onClick={handleConfirmPayment}
                  className="bg-primary text-primary-foreground border-primary hover:bg-primary-hover mb-2.5 inline-flex h-12 w-full items-center justify-center rounded-full border text-sm font-semibold transition-colors"
                >
                  Buat Pesanan &amp; Lanjut Bayar
                </button>

                <button
                  type="button"
                  onClick={handleCheckoutWhatsApp}
                  className="bg-card border-border text-foreground hover:border-primary mb-3.5 inline-flex h-[42px] w-full items-center justify-center gap-2 rounded-full border text-[13px] font-medium transition-colors"
                >
                  <MessageCircle size={15} className="text-primary" />
                  <span>Checkout Cepat via WhatsApp</span>
                </button>

                <div className="text-foreground-muted flex items-center justify-center gap-1.5 text-[11.5px]">
                  <ShieldCheck size={14} className="text-primary" />
                  <span>Produk resmi Calanande · Halal {CALANANDE_CONFIG.halalId}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
CartView.displayName = 'CartView';
