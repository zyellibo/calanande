import { beforeEach, describe, expect, it } from 'vitest';

import { FALLBACK_PRODUCTS } from '@/config/calanande';
import { useStorefrontStore } from '@/stores';

describe('useStorefrontStore', () => {
  beforeEach(() => {
    useStorefrontStore.setState({
      cart: [],
      user: null,
      savedProfiles: {},
      savedCredentials: {},
    });
  });

  it('adds items, increments duplicates, updates quantity, and removes items', () => {
    const product = FALLBACK_PRODUCTS[1];
    if (!product) throw new Error('Expected fallback product');

    useStorefrontStore.getState().addToCart(product, 2, 'forest-500', 'Forest Green');
    expect(useStorefrontStore.getState().cart).toHaveLength(1);
    expect(useStorefrontStore.getState().cart[0]?.qty).toBe(2);

    useStorefrontStore.getState().addToCart(product, 1, 'forest-500', 'Forest Green');
    expect(useStorefrontStore.getState().cart[0]?.qty).toBe(3);

    const key = useStorefrontStore.getState().cart[0]?.key ?? '';
    useStorefrontStore.getState().updateQty(key, -2);
    expect(useStorefrontStore.getState().cart[0]?.qty).toBe(1);

    useStorefrontStore.getState().updateQty(key, -1);
    expect(useStorefrontStore.getState().cart).toHaveLength(0);
  });

  it('validates login format and password length, then persists user profile', () => {
    const badFormat = useStorefrontStore.getState().login('invalid', '123456');
    expect(badFormat.ok).toBe(false);

    const badPass = useStorefrontStore.getState().login('raka@calanande.id', '123');
    expect(badPass.ok).toBe(false);

    const good = useStorefrontStore.getState().login('raka@calanande.id', 'secret12');
    expect(good.ok).toBe(true);
    expect(useStorefrontStore.getState().user?.name).toBe('Raka');

    const wrongPass = useStorefrontStore.getState().login('raka@calanande.id', 'wrong999');
    expect(wrongPass.ok).toBe(false);
  });

  it('places an order and clears the cart', () => {
    const product = FALLBACK_PRODUCTS[1];
    if (!product) throw new Error('Expected fallback product');
    useStorefrontStore.getState().addToCart(product, 1);

    const order = useStorefrontStore.getState().placeOrder({
      items: [{ productId: product.id, name: product.name, qty: 1, price: product.price }],
      shippingMethod: 'Pengiriman Reguler (2–3 hari)',
      shippingCost: 15000,
      paymentMethod: 'QRIS',
      discount: 0,
      total: 62000,
    });

    expect(order.id).toMatch(/^CLN-\d+$/);
    expect(order.status).toBe('Menunggu pembayaran');
    expect(useStorefrontStore.getState().cart).toHaveLength(0);
    expect(useStorefrontStore.getState().orders[0]?.id).toBe(order.id);
  });
});
