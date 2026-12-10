import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { PRODUCTS, type Product } from '../data/products';
import { SITE_CONFIG, buildWhatsAppUrl, formatRupiah } from '../data/siteConfig';
import {
  StoreContext,
  type CartItem,
  type StoredOrder,
  type UserAccount,
} from './useStore';

const DEFAULT_CART: CartItem[] = [
  {
    key: 'toples-680ml__680ml',
    productId: 'toples-680ml',
    variantId: '680ml',
    variantLabel: '680ml Kedap Udara',
    qty: 1,
  },
  {
    key: 'tumbler-500ml__forest-500',
    productId: 'tumbler-500ml',
    variantId: 'forest-500',
    variantLabel: 'Forest Green',
    qty: 1,
  },
];

const DEFAULT_ORDERS: StoredOrder[] = [
  {
    id: 'CLN-1042',
    date: '08 Des 2026',
    items: [
      {
        productId: 'toples-680ml',
        name: 'Toples Calanande 680ml',
        variant: '680ml Kedap Udara',
        qty: 1,
        price: 60000,
      },
      {
        productId: 'tumbler-500ml',
        name: 'Tumbler Calanande 500ml',
        variant: 'Forest Green',
        qty: 1,
        price: 47000,
      },
    ],
    shippingMethod: 'Pengiriman Reguler (2–3 hari)',
    shippingCost: 15000,
    paymentMethod: 'QRIS',
    discount: 0,
    total: 122000,
    recipientName: 'Raka Pratama',
    recipientWhatsapp: '0812-3456-7890',
    shippingAddress: 'Jl. Kemang Raya No. 18, Jakarta Selatan',
    status: 'Siap dikirim',
  },
];

const STORAGE_CART = 'calanande_cart_v1';
const STORAGE_USER = 'calanande_user_v1';
const STORAGE_PROFILES_DB = 'calanande_profiles_v1';
const STORAGE_CREDENTIALS_DB = 'calanande_creds_v1';
const STORAGE_ORDERS = 'calanande_orders_v1';

function formatOrderDate(): string {
  try {
    return new Intl.DateTimeFormat('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }).format(new Date());
  } catch {
    return 'Hari ini';
  }
}

function getSavedProfiles(): Record<string, UserAccount> {
  try {
    const raw = localStorage.getItem(STORAGE_PROFILES_DB);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveProfileRecord(key: string, account: UserAccount) {
  try {
    const db = getSavedProfiles();
    db[key.toLowerCase()] = account;
    localStorage.setItem(STORAGE_PROFILES_DB, JSON.stringify(db));
  } catch {
    // ignore storage errors
  }
}

function getSavedCredentials(): Record<string, string> {
  try {
    const raw = localStorage.getItem(STORAGE_CREDENTIALS_DB);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveCredentialRecord(key: string, password: string) {
  try {
    const creds = getSavedCredentials();
    creds[key.toLowerCase()] = password;
    localStorage.setItem(STORAGE_CREDENTIALS_DB, JSON.stringify(creds));
  } catch {
    // ignore storage errors
  }
}

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_CART);
      return saved ? JSON.parse(saved) : DEFAULT_CART;
    } catch {
      return DEFAULT_CART;
    }
  });

  const [user, setUser] = useState<UserAccount | null>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_USER);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [orders, setOrders] = useState<StoredOrder[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_ORDERS);
      return saved ? JSON.parse(saved) : DEFAULT_ORDERS;
    } catch {
      return DEFAULT_ORDERS;
    }
  });

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [accountModalOpen, setAccountModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CART, JSON.stringify(cart));
    } catch {
      // ignore storage errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      if (user) localStorage.setItem(STORAGE_USER, JSON.stringify(user));
      else localStorage.removeItem(STORAGE_USER);
    } catch {
      // ignore
    }
  }, [user]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_ORDERS, JSON.stringify(orders));
    } catch {
      // ignore
    }
  }, [orders]);

  useEffect(() => {
    const anyOverlayOpen = mobileMenuOpen || searchOpen || accountModalOpen;
    if (!anyOverlayOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileMenuOpen, searchOpen, accountModalOpen]);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const t = window.setTimeout(() => setToastMessage(null), 3400);
    return () => window.clearTimeout(t);
  }, [toastMessage]);

  const cartCount = useMemo(() => cart.reduce((acc, item) => acc + item.qty, 0), [cart]);

  const addToCart = useCallback(
    (product: Product, qty = 1, variantId?: string, variantLabel?: string) => {
      const resolvedVariant =
        variantId || (product.variants && product.variants.length ? product.variants[0].id : 'default');
      const resolvedLabel =
        variantLabel ||
        (product.variants && product.variants.length ? product.variants[0].label : undefined);
      const key = `${product.id}__${resolvedVariant}`;

      setCart((prev) => {
        const existing = prev.find((c) => c.key === key);
        if (existing) {
          return prev.map((c) => (c.key === key ? { ...c, qty: c.qty + qty } : c));
        }
        return [
          ...prev,
          {
            key,
            productId: product.id,
            variantId: resolvedVariant,
            variantLabel: resolvedLabel,
            qty,
          },
        ];
      });
      showToast(`${product.name} ditambahkan ke keranjang (${qty}x)`);
    },
    [showToast]
  );

  const updateQty = useCallback((key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((c) => (c.key === key ? { ...c, qty: c.qty + delta } : c))
        .filter((c) => c.qty > 0)
    );
  }, []);

  const removeFromCart = useCallback(
    (key: string) => {
      setCart((prev) => prev.filter((c) => c.key !== key));
      showToast('Produk dihapus dari keranjang');
    },
    [showToast]
  );

  const clearCart = useCallback(() => {
    setCart([]);
    showToast('Keranjang belanja dikosongkan');
  }, [showToast]);

  const login = useCallback(
    (identifier: string, password: string) => {
      const cleanId = identifier.trim().toLowerCase();
      if (!cleanId) {
        return { ok: false, error: 'Masukkan email atau nomor WhatsApp Anda.' };
      }
      const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanId);
      const digitsOnly = cleanId.replace(/[\s\-+]/g, '');
      const isPhone = /^(08|628)\d{7,12}$/.test(digitsOnly);
      if (!isEmail && !isPhone) {
        return {
          ok: false,
          error: 'Format email atau nomor WhatsApp belum valid (cth. nama@email.com atau 0812xxxxxxxx).',
        };
      }
      if (password.trim().length < 6) {
        return { ok: false, error: 'Kata sandi minimal 6 karakter.' };
      }

      const profiles = getSavedProfiles();
      const existing = profiles[cleanId];
      const creds = getSavedCredentials();
      const storedPass = creds[cleanId];
      if (existing) {
        if (storedPass && storedPass !== password) {
          return { ok: false, error: 'Kata sandi tidak sesuai dengan akun yang tersimpan.' };
        }
        if (!storedPass) {
          saveCredentialRecord(cleanId, password);
        }
        setUser(existing);
        showToast(`Selamat datang kembali, ${existing.name}!`);
        return { ok: true };
      }

      const derivedName = isEmail
        ? cleanId
            .split('@')[0]
            .replace(/[._-]+/g, ' ')
            .split(' ')
            .filter(Boolean)
            .map((w) => w[0].toUpperCase() + w.slice(1))
            .join(' ')
        : `Pelanggan ${digitsOnly.slice(-4)}`;

      const newSession: UserAccount = {
        id: 'usr-' + Date.now(),
        name: derivedName || 'Pelanggan Calanande',
        email: isEmail ? cleanId : `${digitsOnly}@whatsapp.calanande.id`,
        whatsapp: isEmail ? '0812-3456-7890' : identifier.trim(),
        address: 'Jl. Kemang Raya No. 18, Jakarta Selatan',
        favoriteRoast: 'Medium Roast',
      };
      saveProfileRecord(cleanId, newSession);
      saveCredentialRecord(cleanId, password);
      setUser(newSession);
      showToast(`Berhasil masuk sebagai ${newSession.name}`);
      return { ok: true };
    },
    [showToast]
  );

  const quickDemoLogin = useCallback(
    (provider: 'Google' | 'WhatsApp OTP') => {
      const profiles = getSavedProfiles();
      const demoAccount: UserAccount = profiles['raka@calanande.id'] || {
        id: 'usr-demo',
        name: 'Raka Pratama',
        email: 'raka@calanande.id',
        whatsapp: '0812-3456-7890',
        address: 'Jl. Senopati No. 42, Jakarta Selatan',
        favoriteRoast: 'Medium Roast',
      };
      saveProfileRecord('raka@calanande.id', demoAccount);
      setUser(demoAccount);
      showToast(`Berhasil masuk via ${provider} (${demoAccount.name})`);
    },
    [showToast]
  );

  const logout = useCallback(() => {
    setUser(null);
    setAccountModalOpen(false);
    showToast('Anda telah keluar dari akun.');
  }, [showToast]);

  const updateProfile = useCallback(
    (updates: { name: string; whatsapp: string; address: string; favoriteRoast: string }) => {
      setUser((prev) => {
        if (!prev) return prev;
        const next: UserAccount = {
          ...prev,
          name: updates.name.trim() || prev.name,
          whatsapp: updates.whatsapp.trim() || prev.whatsapp,
          address: updates.address.trim(),
          favoriteRoast: updates.favoriteRoast,
        };
        saveProfileRecord(next.email, next);
        return next;
      });
      showToast('Profil, alamat & preferensi sangrai tersimpan.');
    },
    [showToast]
  );

  const placeOrder = useCallback(
    (orderInput: Omit<StoredOrder, 'id' | 'date' | 'status'>) => {
      const num = Math.floor(1050 + Math.random() * 8900);
      const newOrder: StoredOrder = {
        ...orderInput,
        id: `CLN-${num}`,
        date: formatOrderDate(),
        status:
          orderInput.paymentMethod === 'Bayar via WhatsApp'
            ? 'Menunggu konfirmasi WA'
            : 'Menunggu pembayaran',
      };
      setOrders((prev) => [newOrder, ...prev]);
      setCart([]);
      return newOrder;
    },
    []
  );

  const reorderFromHistory = useCallback(
    (order: StoredOrder) => {
      let addedCount = 0;
      setCart((prev) => {
        const next = [...prev];
        for (const item of order.items) {
          const matchedProduct =
            (item.productId && PRODUCTS.find((p) => p.id === item.productId)) ||
            PRODUCTS.find((p) => p.name.toLowerCase() === item.name.toLowerCase());
          if (!matchedProduct) continue;
          const variantObj = item.variant
            ? matchedProduct.variants?.find(
                (v) => v.label.toLowerCase() === item.variant?.toLowerCase()
              )
            : matchedProduct.variants?.[0];
          const resolvedVariant = variantObj?.id || matchedProduct.variants?.[0]?.id || 'default';
          const resolvedLabel = variantObj?.label || item.variant || matchedProduct.variants?.[0]?.label;
          const key = `${matchedProduct.id}__${resolvedVariant}`;
          const existingIdx = next.findIndex((c) => c.key === key);
          if (existingIdx >= 0) {
            next[existingIdx] = { ...next[existingIdx], qty: next[existingIdx].qty + item.qty };
          } else {
            next.push({
              key,
              productId: matchedProduct.id,
              variantId: resolvedVariant,
              variantLabel: resolvedLabel,
              qty: item.qty,
            });
          }
          addedCount += item.qty;
        }
        return next;
      });
      setAccountModalOpen(false);
      showToast(
        addedCount > 0
          ? `${addedCount} produk dari pesanan #${order.id} ditambahkan ke keranjang.`
          : 'Produk dari pesanan ini tidak tersedia.'
      );
    },
    [showToast]
  );

  const openProductWhatsApp = useCallback(
    (product: Product, variantLabel?: string, qty = 1) => {
      const variantText = variantLabel ? ` (${variantLabel})` : '';
      const priceLine =
        product.price !== null
          ? `- Harga tercantum: ${formatRupiah(product.price)}\nMohon informasi ketersediaan stok dan total pengirimannya.`
          : 'Mohon informasi harga terbaru, ketersediaan stok, dan estimasi ongkos kirimnya.';
      const msg = `Halo ${SITE_CONFIG.brandName}, saya ingin memesan:\n- ${product.name}${variantText} x ${qty}\n${priceLine}\nTerima kasih!`;
      window.open(buildWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
    },
    []
  );

  const openGeneralWhatsApp = useCallback((customMsg?: string) => {
    const msg =
      customMsg ||
      `Halo ${SITE_CONFIG.brandName}, saya ingin konsultasi & memesan produk kopi Calanande.`;
    window.open(buildWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
  }, []);

  return (
    <StoreContext.Provider
      value={{
        cart,
        cartCount,
        addToCart,
        updateQty,
        removeFromCart,
        clearCart,
        user,
        orders,
        login,
        quickDemoLogin,
        logout,
        updateProfile,
        placeOrder,
        reorderFromHistory,
        mobileMenuOpen,
        setMobileMenuOpen,
        searchOpen,
        setSearchOpen,
        accountModalOpen,
        setAccountModalOpen,
        toastMessage,
        showToast,
        openProductWhatsApp,
        openGeneralWhatsApp,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};
