import type { Product } from '@/modules/shop/domain/types';

import { createSeededRandom, chance, floatBetween, intBetween, pick } from './seededRandom';
import { PRODUCT_CATEGORIES, PRODUCT_FORMS, PRODUCT_NAME_FRAGMENTS } from './wordLists';

export function generateProducts(count: number, seed = 2): Product[] {
  const rand = createSeededRandom(seed);
  const products: Product[] = [];

  for (let i = 0; i < count; i++) {
    const herb = pick(rand, PRODUCT_NAME_FRAGMENTS);
    const form = pick(rand, PRODUCT_FORMS);
    const category = pick(rand, PRODUCT_CATEGORIES);
    const name = `${herb} ${form}`;

    products.push({
      id: `prod-${i}`,
      name,
      category,
      price: floatBetween(rand, 99, 2499, 0),
      rating: floatBetween(rand, 2.8, 5, 1),
      reviewCount: intBetween(rand, 0, 5000),
      inStock: chance(rand, 0.85),
      description: `${name} is an Ayurvedic ${category.toLowerCase()} formulation crafted from traditional ${herb} extracts.`,
      imageSeed: `${herb}-${form}-${i}`,
    });
  }

  return products;
}
