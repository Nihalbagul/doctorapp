import { PRODUCT_CATEGORIES } from '@/shared/mocks/generators/wordLists';

/**
 * Products are mock data with no real photos (see README trade-offs). Rather than a flat gray
 * box, each card gets a deterministic tint + category icon derived from imageSeed — distinct and
 * stable per product, with no network dependency (works offline, unlike a seeded photo CDN would).
 */
// Widely-supported, non-person emoji only: 🛡️/🦴/🫙 fell back to a generic silhouette on this
// Android emulator's emoji font, and 💆 ("person getting massage") just reads as a plain person
// portrait at 36-72px — confirmed on-device during manual QA, not a hypothetical concern.
const CATEGORY_ICON: Record<(typeof PRODUCT_CATEGORIES)[number], string> = {
  'Herbal Supplements': '🌿',
  'Skin Care': '✨',
  'Hair Care': '🧴',
  'Digestive Wellness': '🍃',
  'Immunity Boosters': '🍊',
  'Joint Care': '💪',
  'Personal Care': '🧼',
  'Teas & Infusions': '🍵',
  'Oils & Balms': '💧',
  'Womens Wellness': '🌸',
};

export function iconForCategory(category: string): string {
  return CATEGORY_ICON[category as (typeof PRODUCT_CATEGORIES)[number]] ?? '🌿';
}
