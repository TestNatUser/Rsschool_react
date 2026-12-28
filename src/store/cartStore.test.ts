import { selectCartItems, selectItemCount, selectItemQuantity, useCartStore } from './cartStore';

describe('cartStore', () => {
  beforeEach(() => {
    localStorage.clear();
    useCartStore.setState({ items: [] });
  });

  it('adds a new item and increments quantity when added again', () => {
    useCartStore.getState().addItem(1);
    useCartStore.getState().addItem(2);
    expect(selectCartItems(useCartStore.getState())).toEqual([
      { productId: 1, quantity: 1 },
      { productId: 2, quantity: 1 },
    ]);

    useCartStore.getState().addItem(1);
    expect(selectItemQuantity(1)(useCartStore.getState())).toBe(2);
    expect(selectItemQuantity(2)(useCartStore.getState())).toBe(1);
    expect(selectItemQuantity(99)(useCartStore.getState())).toBe(0);
  });

  it('updates quantity and removes item when quantity is <= 0', () => {
    useCartStore.getState().addItem(1);
    useCartStore.getState().addItem(2);
    useCartStore.getState().setQuantity(1, 4);
    expect(selectItemQuantity(1)(useCartStore.getState())).toBe(4);
    expect(selectItemQuantity(2)(useCartStore.getState())).toBe(1);

    useCartStore.getState().setQuantity(1, 0);
    expect(selectCartItems(useCartStore.getState())).toEqual([{ productId: 2, quantity: 1 }]);
  });

  it('removes an item and clears the cart', () => {
    useCartStore.getState().addItem(1);
    useCartStore.getState().addItem(2);
    expect(selectItemCount(useCartStore.getState())).toBe(2);

    useCartStore.getState().removeItem(1);
    expect(selectCartItems(useCartStore.getState())).toEqual([{ productId: 2, quantity: 1 }]);

    useCartStore.getState().clearCart();
    expect(selectItemCount(useCartStore.getState())).toBe(0);
  });

  it('persists cart items to localStorage', () => {
    useCartStore.getState().addItem(2);
    const saved = localStorage.getItem('mini-shop-cart');
    expect(saved).not.toBeNull();
    expect(saved).toContain('"productId":2');
  });
});
