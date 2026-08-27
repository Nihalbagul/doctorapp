import { computeCheckoutSummary } from './computeCheckoutSummary';
import type { CartItem } from './types';

describe('computeCheckoutSummary', () => {
  it('returns all zeros for an empty cart', () => {
    expect(computeCheckoutSummary([])).toEqual({ subtotal: 0, discount: 0, shipping: 0, tax: 0, total: 0 });
  });

  it('applies flat shipping and tax below the free-shipping threshold', () => {
    const items: CartItem[] = [{ productId: 'p1', qty: 1, unitPriceSnapshot: 500 }];
    const result = computeCheckoutSummary(items);
    expect(result.subtotal).toBe(500);
    expect(result.discount).toBe(0);
    expect(result.shipping).toBe(79);
    expect(result.tax).toBe(25); // 5% of 500
    expect(result.total).toBe(500 + 79 + 25);
  });

  it('waives shipping at or above the free-shipping threshold', () => {
    const items: CartItem[] = [{ productId: 'p1', qty: 1, unitPriceSnapshot: 999 }];
    const result = computeCheckoutSummary(items);
    expect(result.shipping).toBe(0);
  });

  it('applies a bulk discount above the discount threshold', () => {
    const items: CartItem[] = [{ productId: 'p1', qty: 1, unitPriceSnapshot: 2500 }];
    const result = computeCheckoutSummary(items);
    expect(result.discount).toBe(250); // 10% of 2500
    expect(result.shipping).toBe(0); // discounted subtotal (2250) still clears free-shipping threshold
    expect(result.tax).toBe(Math.round(2250 * 0.05));
  });

  it('sums quantities and multiple line items correctly', () => {
    const items: CartItem[] = [
      { productId: 'p1', qty: 2, unitPriceSnapshot: 100 },
      { productId: 'p2', qty: 3, unitPriceSnapshot: 50 },
    ];
    const result = computeCheckoutSummary(items);
    expect(result.subtotal).toBe(2 * 100 + 3 * 50);
  });
});
