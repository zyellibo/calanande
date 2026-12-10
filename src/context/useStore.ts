import { createContext, useContext } from 'react';
import type { Product } from '../data/products';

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

export interface StoredOrderItem {
  productId?: string;
  name: string;
  variant?: string;
  qty: number;
  price: number | null;
}

export interface StoredOrder {
  id: string;
  date: string;
  items: StoredOrderItem[];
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

export interface StoreContextValue {
  cart: CartItem[];
  cartCount: number;
  addToCart: (product: Product, qty?: number, variantId?: string, variantLabel?: string) => void;
  updateQty: (key: string, delta: number) => void;
  removeFromCart: (key: string) => void;
  clearCart: () => void;

  user: UserAccount | null;
  orders: StoredOrder[];
  login: (identifier: string, password: string) => { ok: boolean; error?: string };
  quickDemoLogin: (provider: 'Google' | 'WhatsApp OTP') => void;
  logout: () => void;
  updateProfile: (updates: {
    name: string;
    whatsapp: string;
    address: string;
    favoriteRoast: string;
  }) => void;
  placeOrder: (order: Omit<StoredOrder, 'id' | 'date' | 'status'>) => StoredOrder;
  reorderFromHistory: (order: StoredOrder) => void;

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

export const StoreContext = createContext<StoreContextValue | null>(null);

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
