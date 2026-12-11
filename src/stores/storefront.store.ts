import { toast } from 'sonner';
import { create } from 'zustand';
import { createJSONStorage, devtools, persist } from 'zustand/middleware';

import {
  buildWhatsAppUrl,
  CALANANDE_CONFIG,
  FALLBACK_PRODUCTS,
  formatRupiah,
} from '@/config/calanande';
import type { ProductVO } from '@/types/value-objects';

export interface CartItem {
  key: string;
  productId: string;
  productSlug: string;
  variantId: string;
  variantLabel?: string;
  qty: number;
}

export interface CustomerAccount {
  id: string;
  name: string;
  email: string;
  whatsapp: string;
  address: string;
  favoriteRoast: string;
}

export interface OrderItem {
  productId: string;
  name: string;
  variant?: string;
  qty: number;
  price: number | null;
}

export interface StoredOrder {
  id: string;
  date: string;
  items: OrderItem[];
  shippingMethod: string;
  shippingCost: number;
  paymentMethod: string;
  discount: number;
  total: number;
  note?: string;
  recipientName?: string;
  recipientWhatsapp?: string;
  shippingAddress?: string;
  status: string;
}

interface StorefrontState {
  cart: CartItem[];
  user: CustomerAccount | null;
  orders: StoredOrder[];
  savedProfiles: Record<string, CustomerAccount>;
  savedCredentials: Record<string, string>;
  mobileMenuOpen: boolean;
  searchOpen: boolean;
  accountModalOpen: boolean;
}

interface StorefrontActions {
  addToCart: (product: ProductVO, qty?: number, variantId?: string, variantLabel?: string) => void;
  updateQty: (key: string, delta: number) => void;
  removeFromCart: (key: string) => void;
  clearCart: () => void;
  login: (identifier: string, password: string) => { ok: boolean; error?: string };
  quickDemoLogin: (provider: 'Google' | 'WhatsApp OTP') => void;
  logout: () => void;
  updateProfile: (updates: {
    name: string;
    whatsapp: string;
    address: string;
    favoriteRoast: string;
  }) => void;
  placeOrder: (orderInput: Omit<StoredOrder, 'id' | 'date' | 'status'>) => StoredOrder;
  reorderFromHistory: (order: StoredOrder, catalog?: readonly ProductVO[]) => void;
  setMobileMenuOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  setAccountModalOpen: (open: boolean) => void;
  openProductWhatsApp: (product: ProductVO, variantLabel?: string, qty?: number) => void;
  openGeneralWhatsApp: (customMsg?: string) => void;
}

export type StorefrontStore = StorefrontState & StorefrontActions;

const DEFAULT_CART: CartItem[] = [
  {
    key: 'toples-calanande-680ml__680ml',
    productId: 'toples-680ml',
    productSlug: 'toples-calanande-680ml',
    variantId: '680ml',
    variantLabel: '680ml Kedap Udara',
    qty: 1,
  },
  {
    key: 'tumbler-calanande-500ml__forest-500',
    productId: 'tumbler-500ml',
    productSlug: 'tumbler-calanande-500ml',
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

const noopStorage = {
  getItem: () => null,
  setItem: () => undefined,
  removeItem: () => undefined,
};

export const useStorefrontStore = create<StorefrontStore>()(
  devtools(
    persist(
      (set, get) => ({
        cart: DEFAULT_CART,
        user: null,
        orders: DEFAULT_ORDERS,
        savedProfiles: {},
        savedCredentials: {},
        mobileMenuOpen: false,
        searchOpen: false,
        accountModalOpen: false,

        addToCart: (product, qty = 1, variantId, variantLabel) => {
          const resolvedVariant = variantId || product.variants[0]?.id || 'default';
          const resolvedLabel = variantLabel || product.variants[0]?.label;
          const key = `${product.slug}__${resolvedVariant}`;

          set(
            (state) => {
              const existing = state.cart.find((c) => c.key === key);
              if (existing) {
                return {
                  cart: state.cart.map((c) => (c.key === key ? { ...c, qty: c.qty + qty } : c)),
                };
              }
              return {
                cart: [
                  ...state.cart,
                  {
                    key,
                    productId: product.id,
                    productSlug: product.slug,
                    variantId: resolvedVariant,
                    ...(resolvedLabel ? { variantLabel: resolvedLabel } : {}),
                    qty,
                  },
                ],
              };
            },
            false,
            'storefront/addToCart',
          );
          toast.success(`${product.name} ditambahkan ke keranjang (${qty}x)`);
        },

        updateQty: (key, delta) =>
          set(
            (state) => ({
              cart: state.cart
                .map((c) => (c.key === key ? { ...c, qty: c.qty + delta } : c))
                .filter((c) => c.qty > 0),
            }),
            false,
            'storefront/updateQty',
          ),

        removeFromCart: (key) => {
          set(
            (state) => ({ cart: state.cart.filter((c) => c.key !== key) }),
            false,
            'storefront/removeFromCart',
          );
          toast.info('Produk dihapus dari keranjang');
        },

        clearCart: () => {
          set({ cart: [] }, false, 'storefront/clearCart');
          toast.info('Keranjang belanja dikosongkan');
        },

        login: (identifier, password) => {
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
              error:
                'Format email atau nomor WhatsApp belum valid (cth. nama@email.com atau 0812xxxxxxxx).',
            };
          }
          if (password.trim().length < 6) {
            return { ok: false, error: 'Kata sandi minimal 6 karakter.' };
          }

          const { savedProfiles, savedCredentials } = get();
          const existing = savedProfiles[cleanId];
          const storedPass = savedCredentials[cleanId];
          if (existing) {
            if (storedPass && storedPass !== password) {
              return { ok: false, error: 'Kata sandi tidak sesuai dengan akun yang tersimpan.' };
            }
            set(
              (state) => ({
                user: existing,
                savedCredentials: storedPass
                  ? state.savedCredentials
                  : { ...state.savedCredentials, [cleanId]: password },
              }),
              false,
              'storefront/loginExisting',
            );
            toast.success(`Selamat datang kembali, ${existing.name}!`);
            return { ok: true };
          }

          const localPart = cleanId.split('@')[0] ?? '';
          const derivedName = isEmail
            ? localPart
                .replace(/[._-]+/g, ' ')
                .split(' ')
                .filter(Boolean)
                .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
                .join(' ')
            : `Pelanggan ${digitsOnly.slice(-4)}`;

          const newSession: CustomerAccount = {
            id: `usr-${Date.now()}`,
            name: derivedName || 'Pelanggan Calanande',
            email: isEmail ? cleanId : `${digitsOnly}@whatsapp.calanande.id`,
            whatsapp: isEmail ? '0812-3456-7890' : identifier.trim(),
            address: 'Jl. Kemang Raya No. 18, Jakarta Selatan',
            favoriteRoast: 'Medium Roast',
          };

          set(
            (state) => ({
              user: newSession,
              savedProfiles: { ...state.savedProfiles, [cleanId]: newSession },
              savedCredentials: { ...state.savedCredentials, [cleanId]: password },
            }),
            false,
            'storefront/loginNew',
          );
          toast.success(`Berhasil masuk sebagai ${newSession.name}`);
          return { ok: true };
        },

        quickDemoLogin: (provider) => {
          const { savedProfiles } = get();
          const demoAccount: CustomerAccount = savedProfiles['raka@calanande.id'] ?? {
            id: 'usr-demo',
            name: 'Raka Pratama',
            email: 'raka@calanande.id',
            whatsapp: '0812-3456-7890',
            address: 'Jl. Senopati No. 42, Jakarta Selatan',
            favoriteRoast: 'Medium Roast',
          };
          set(
            (state) => ({
              user: demoAccount,
              savedProfiles: { ...state.savedProfiles, 'raka@calanande.id': demoAccount },
            }),
            false,
            'storefront/quickDemoLogin',
          );
          toast.success(`Berhasil masuk via ${provider} (${demoAccount.name})`);
        },

        logout: () => {
          set({ user: null, accountModalOpen: false }, false, 'storefront/logout');
          toast.info('Anda telah keluar dari akun.');
        },

        updateProfile: (updates) => {
          set(
            (state) => {
              if (!state.user) return state;
              const next: CustomerAccount = {
                ...state.user,
                name: updates.name.trim() || state.user.name,
                whatsapp: updates.whatsapp.trim() || state.user.whatsapp,
                address: updates.address.trim(),
                favoriteRoast: updates.favoriteRoast,
              };
              return {
                user: next,
                savedProfiles: {
                  ...state.savedProfiles,
                  [next.email.toLowerCase()]: next,
                },
              };
            },
            false,
            'storefront/updateProfile',
          );
          toast.success('Profil, alamat & preferensi sangrai tersimpan.');
        },

        placeOrder: (orderInput) => {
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
          set(
            (state) => ({
              orders: [newOrder, ...state.orders],
              cart: [],
            }),
            false,
            'storefront/placeOrder',
          );
          return newOrder;
        },

        reorderFromHistory: (order, catalog = FALLBACK_PRODUCTS) => {
          let addedCount = 0;
          set(
            (state) => {
              const next = [...state.cart];
              for (const item of order.items) {
                const matchedProduct =
                  catalog.find((p) => p.id === item.productId || p.slug === item.productId) ??
                  catalog.find((p) => p.name.toLowerCase() === item.name.toLowerCase());
                if (!matchedProduct) continue;

                const variantObj = item.variant
                  ? matchedProduct.variants.find(
                      (v) => v.label.toLowerCase() === item.variant?.toLowerCase(),
                    )
                  : matchedProduct.variants[0];
                const resolvedVariant =
                  variantObj?.id ?? matchedProduct.variants[0]?.id ?? 'default';
                const resolvedLabel =
                  variantObj?.label ?? item.variant ?? matchedProduct.variants[0]?.label;
                const key = `${matchedProduct.slug}__${resolvedVariant}`;
                const existingIdx = next.findIndex((c) => c.key === key);
                const existingItem = existingIdx >= 0 ? next[existingIdx] : undefined;
                if (existingItem) {
                  next[existingIdx] = { ...existingItem, qty: existingItem.qty + item.qty };
                } else {
                  next.push({
                    key,
                    productId: matchedProduct.id,
                    productSlug: matchedProduct.slug,
                    variantId: resolvedVariant,
                    ...(resolvedLabel ? { variantLabel: resolvedLabel } : {}),
                    qty: item.qty,
                  });
                }
                addedCount += item.qty;
              }
              return { cart: next, accountModalOpen: false };
            },
            false,
            'storefront/reorderFromHistory',
          );

          if (addedCount > 0) {
            toast.success(
              `${addedCount} produk dari pesanan #${order.id} ditambahkan ke keranjang.`,
            );
          } else {
            toast.info('Produk dari pesanan ini tidak tersedia.');
          }
        },

        setMobileMenuOpen: (open) =>
          set({ mobileMenuOpen: open }, false, 'storefront/setMobileMenuOpen'),
        setSearchOpen: (open) => set({ searchOpen: open }, false, 'storefront/setSearchOpen'),
        setAccountModalOpen: (open) =>
          set({ accountModalOpen: open }, false, 'storefront/setAccountModalOpen'),

        openProductWhatsApp: (product, variantLabel, qty = 1) => {
          const variantText = variantLabel ? ` (${variantLabel})` : '';
          const priceLine =
            product.price !== null
              ? `- Harga tercantum: ${formatRupiah(product.price)}\nMohon informasi ketersediaan stok dan total pengirimannya.`
              : 'Mohon informasi harga terbaru, ketersediaan stok, dan estimasi ongkos kirimnya.';
          const msg = `Halo ${CALANANDE_CONFIG.brandName}, saya ingin memesan:\n- ${product.name}${variantText} x ${qty}\n${priceLine}\nTerima kasih!`;
          window.open(buildWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
        },

        openGeneralWhatsApp: (customMsg) => {
          const msg =
            customMsg ||
            `Halo ${CALANANDE_CONFIG.brandName}, saya ingin konsultasi & memesan produk kopi Calanande.`;
          window.open(buildWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
        },
      }),
      {
        name: 'calanande_storefront_v1',
        storage: createJSONStorage(() =>
          typeof window !== 'undefined' ? window.localStorage : noopStorage,
        ),
        partialize: (state) => ({
          cart: state.cart,
          user: state.user,
          orders: state.orders,
          savedProfiles: state.savedProfiles,
          savedCredentials: state.savedCredentials,
        }),
      },
    ),
    { name: 'CalanandeStorefront' },
  ),
);
