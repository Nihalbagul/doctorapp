import type { CartItem } from './types';

export interface CheckoutSummary {
  subtotal: number;
  discount: number;
  shipping: number;
  tax: number;
  total: number;
}

const FREE_SHIPPING_THRESHOLD = 999;
const SHIPPING_FLAT_FEE = 79;
const BULK_DISCOUNT_THRESHOLD = 2000;
const BULK_DISCOUNT_RATE = 0.1;
const TAX_RATE = 0.05;

/**
 * Illustrative mock checkout math — not real pricing rules, just enough
 * structure (discount tiers, free-shipping threshold, tax) to demonstrate a
 * non-trivial, independently-testable calculation.
 */
export function computeCheckoutSummary(items: CartItem[]): CheckoutSummary {
  const subtotal = items.reduce((sum, item) => sum + item.unitPriceSnapshot * item.qty, 0);
  const discount = subtotal >= BULK_DISCOUNT_THRESHOLD ? Math.round(subtotal * BULK_DISCOUNT_RATE) : 0;
  const discountedSubtotal = subtotal - discount;
  const shipping = items.length === 0 || discountedSubtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FLAT_FEE;
  const tax = Math.round(discountedSubtotal * TAX_RATE);
  const total = discountedSubtotal + shipping + tax;

  return { subtotal, discount, shipping, tax, total };
}
