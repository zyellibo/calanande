import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { PRODUCTS, type Product } from '../data/products';
import { SITE_CONFIG, buildWhatsAppUrl, formatRupiah } from '../data/siteConfig';

export interface CartItem {
  key: string; // productId + variantId
  productId: string;
  variantId?: string;
  variantLabel?: string;
  qty: number;
}

export interface UserAccount {
  id: string;
  name: string;
  whatsapp: string;
  email: string;
  address?: string;
  favoriteRoast?: string;
}

export interface StoredOrder {
  id: string;
  date: string;
  items: { name: string; variant?: string; qty: number; price: number | null }[];
  shippingMethod: string;
  shippingCost: number;
  paymentMethod: string;
  discount: number;
  total: number;
  note?: string;
  status: string;
}

interface StoreContextValue {
  cart: CartItem[];
  cartCount: number;
  addToCart: (product: Product, qty?: number, variantId?: string, variantLabel?: string) => void;
  updateQty: (key: string, delta: number) => void;
  removeFromCart: (key: string) => void;
  clearCart: () => void;

  user: UserAccount | null;
  orders: StoredOrder[];
  login: (identifier: string, password: string) => { ok: boolean; error?: string };
  register: (payload: { name: string; whatsapp: string; email: string; password: string }) => {
    ok: boolean;
    error?: string;
  };
  quickDemoLogin: (provider: 'Google' | 'WhatsApp OTP') => void;
  logout: () => void;
  updateAddress: (address: string, favoriteRoast: string) => void;
  placeOrder: (order: Omit<StoredOrder, 'id' | 'date' | 'status'>) => StoredOrder;

  mobileMenuOpen: boolean;
  setMobileMenuOpen: (v: boolean) => void;
  searchOpen: boolean;
  setSearchOpen: (v: boolean) => void;
  accountModalOpen: boolean;
  setAccountModalOpen: (v: boolean) => void;

  toastMessage: string | null;
  showToast: (msg: string) => void;

  openProductWhatsApp: (product: Product, variantLabel?: string, qty?: number) => void;
  openGeneralWhatsApp: (customMsg?: string) => void;
}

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
      { name: 'Toples Calanande 680ml', qty: 1, price: 60000 },
      { name: 'Tumbler Calanande 500ml', variant: 'Forest Green', qty: 1, price: 47000 },
    ],
    shippingMethod: 'Pengiriman Reguler (2–3 hari)',
    shippingCost: 15000,
    paymentMethod: 'QRIS',
    discount: 0,
    total: 122000,
    status: 'Siap dikirim',
  },
];

const STORAGE_CART = 'calanande_cart_v1';
const STORAGE_USER = 'calanande_user_v1';
const STORAGE_USERS_DB = 'calanande_users_db_v1';
const STORAGE_ORDERS = 'calanande_orders_v1';

const StoreContext = createContext<StoreContextValue | null>(null);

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

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  useEffect(() => {
    if (!toastMessage) return;
    const t = window.setTimeout(() => setToastMessage(null), 3200);
    return () => window.clearTimeout(t);
  }, [toastMessage]);

  const cartCount = useMemo(() => cart.reduce((acc, item) => acc + item.qty, 0), [cart]);

  const addToCart = (product: Product, qty = 1, variantId?: string, variantLabel?: string) => {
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
  };

  const updateQty = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((c) => (c.key === key ? { ...c, qty: c.qty + delta } : c))
        .filter((c) => c.qty > 0)
    );
  };

  const removeFromCart = (key: string) => {
    setCart((prev) => prev.filter((c) => c.key !== key));
    showToast('Produk dihapus dari keranjang');
  };

  const clearCart = () => {
    setCart([]);
    showToast('Keranjang belanja dikosongkan');
  };

  const getUsersDb = (): Array<UserAccount & { password: string }> => {
    try {
      const raw = localStorage.getItem(STORAGE_USERS_DB);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  };

  const login = (identifier: string, password: string) => {
    const cleanId = identifier.trim().toLowerCase();
    if (!cleanId || !password.trim()) {
      return { ok: false, error: 'Masukkan email/WhatsApp dan kata sandi.' };
    }
    const db = getUsersDb();
    const matched = db.find(
      (u) => u.email.toLowerCase() === cleanId || u.whatsapp.toLowerCase() === cleanId
    );
    if (matched) {
      if (matched.password !== password) {
        return { ok: false, error: 'Kata sandi tidak sesuai.' };
      }
      const { password: _, ...safeUser } = matched;
      setUser(safeUser);
      showToast(`Selamat datang kembali, ${safeUser.name}!`);
      return { ok: true };
    }
    // Graceful demo login if account not registered in localStorage yet
    if (password.length >= 6) {
      const demoName = cleanId.includes('@')
        ? cleanId.split('@')[0].replace(/[._]/g, ' ')
        : 'Raka Pratama';
      const formattedName = demoName
        .split(' ')
        .map((w) => (w ? w[0].toUpperCase() + w.slice(1) : ''))
        .join(' ');
      const newSession: UserAccount = {
        id: 'usr-' + Date.now(),
        name: formattedName,
        email: cleanId.includes('@') ? cleanId : 'pelanggan@calanande.id',
        whatsapp: cleanId.includes('@') ? '0812xxxxxxxx' : cleanId,
        address: 'Jl. Kemang Raya No. 18, Jakarta Selatan',
        favoriteRoast: 'Medium Roast',
      };
      setUser(newSession);
      showToast(`Berhasil masuk sebagai ${newSession.name}`);
      return { ok: true };
    }
    return { ok: false, error: 'Akun belum terdaftar atau kata sandi minimal 6 karakter.' };
  };

  const register = (payload: { name: string; whatsapp: string; email: string; password: string }) => {
    if (!payload.name.trim() || !payload.whatsapp.trim() || !payload.email.trim()) {
      return { ok: false, error: 'Lengkapi nama, nomor WhatsApp, dan email.' };
    }
    if (payload.password.length < 8) {
      return { ok: false, error: 'Kata sandi minimal 8 karakter.' };
    }
    const db = getUsersDb();
    if (db.some((u) => u.email.toLowerCase() === payload.email.trim().toLowerCase())) {
      return { ok: false, error: 'Email sudah terdaftar. Silakan masuk ke akun.' };
    }
    const newUser: UserAccount & { password: string } = {
      id: 'usr-' + Date.now(),
      name: payload.name.trim(),
      whatsapp: payload.whatsapp.trim(),
      email: payload.email.trim(),
      password: payload.password,
      favoriteRoast: 'Medium Roast',
    };
    try {
      localStorage.setItem(STORAGE_USERS_DB, JSON.stringify([...db, newUser]));
    } catch {
      // ignore
    }
    const { password: _, ...safeUser } = newUser;
    setUser(safeUser);
    showToast(`Akun ${safeUser.name} berhasil dibuat!`);
    return { ok: true };
  };

  const quickDemoLogin = (provider: 'Google' | 'WhatsApp OTP') => {
    const demoUser: UserAccount = {
      id: 'usr-demo',
      name: 'Raka Pratama',
      email: 'raka@calanande.id',
      whatsapp: '0812-3456-7890',
      address: 'Jl. Senopati No. 42, Jakarta Selatan',
      favoriteRoast: 'Medium Roast',
    };
    setUser(demoUser);
    showToast(`Berhasil masuk via ${provider} (${demoUser.name})`);
  };

  const logout = () => {
    setUser(null);
    setAccountModalOpen(false);
    showToast('Anda telah keluar dari akun.');
  };

  const updateAddress = (address: string, favoriteRoast: string) => {
    if (!user) return;
    setUser({ ...user, address, favoriteRoast });
    showToast('Preferensi akun & alamat tersimpan.');
  };

  const placeOrder = (orderInput: Omit<StoredOrder, 'id' | 'date' | 'status'>) => {
    const num = Math.floor(1050 + Math.random() * 8900);
    const newOrder: StoredOrder = {
      ...orderInput,
      id: `CLN-${num}`,
      date: 'Hari ini',
      status: 'Menunggu konfirmasi',
    };
    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    return newOrder;
  };

  const openProductWhatsApp = (product: Product, variantLabel?: string, qty = 1) => {
    const variantText = variantLabel ? ` (${variantLabel})` : '';
    const msg = `Halo ${SITE_CONFIG.brandName}, saya ingin memesan:\n- ${product.name}${variantText} x ${qty}\n- Harga tercantum: ${formatRupiah(
      product.price
    )}\nMohon informasi ketersediaan stok dan total pengirimannya. Terima kasih!`;
    window.open(buildWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
  };

  const openGeneralWhatsApp = (customMsg?: string) => {
    const msg =
      customMsg ||
      `Halo ${SITE_CONFIG.brandName}, saya ingin konsultasi & memesan produk kopi Calanande.`;
    window.open(buildWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
  };

  // Expose helper for debugging/unused check cleanliness
  void PRODUCTS;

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
        register,
        quickDemoLogin,
        logout,
        updateAddress,
        placeOrder,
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

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
