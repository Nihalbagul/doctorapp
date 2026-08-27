import { act } from '@testing-library/react-native';

import { selectCartItemCount, useCartStore } from './cart.store';

describe('cart.store', () => {
  beforeEach(() => {
    act(() => useCartStore.getState().clear());
  });

  it('starts empty', () => {
    expect(useCartStore.getState().items).toEqual([]);
  });

  it('adds a new item with a price snapshot', () => {
    act(() => useCartStore.getState().addItem('p1', 250));
    expect(useCartStore.getState().items).toEqual([{ productId: 'p1', qty: 1, unitPriceSnapshot: 250 }]);
  });

  it('increments quantity when adding the same product again', () => {
    act(() => {
      useCartStore.getState().addItem('p1', 250);
      useCartStore.getState().addItem('p1', 250);
    });
    expect(useCartStore.getState().items).toEqual([{ productId: 'p1', qty: 2, unitPriceSnapshot: 250 }]);
  });

  it('does not overwrite the price snapshot on repeat add', () => {
    act(() => {
      useCartStore.getState().addItem('p1', 250);
      useCartStore.getState().addItem('p1', 999); // price changed server-side after first add
    });
    expect(useCartStore.getState().items[0].unitPriceSnapshot).toBe(250);
  });

  it('setQty updates the quantity for an existing item', () => {
    act(() => {
      useCartStore.getState().addItem('p1', 250);
      useCartStore.getState().setQty('p1', 5);
    });
    expect(useCartStore.getState().items[0].qty).toBe(5);
  });

  it('setQty removes the item when quantity drops to zero', () => {
    act(() => {
      useCartStore.getState().addItem('p1', 250);
      useCartStore.getState().setQty('p1', 0);
    });
    expect(useCartStore.getState().items).toEqual([]);
  });

  it('removeItem drops the item entirely', () => {
    act(() => {
      useCartStore.getState().addItem('p1', 250);
      useCartStore.getState().removeItem('p1');
    });
    expect(useCartStore.getState().items).toEqual([]);
  });

  it('selectCartItemCount sums quantities across items', () => {
    act(() => {
      useCartStore.getState().addItem('p1', 250, 2);
      useCartStore.getState().addItem('p2', 100, 3);
    });
    expect(selectCartItemCount(useCartStore.getState())).toBe(5);
  });
});
