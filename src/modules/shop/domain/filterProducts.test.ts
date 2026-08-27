import { filterAndSortProducts } from './filterProducts';
import { DEFAULT_PRODUCT_FILTERS, type Product } from './types';

function makeProduct(overrides: Partial<Product> = {}): Product {
  return {
    id: 'p1',
    name: 'Ashwagandha Capsules',
    category: 'Herbal Supplements',
    price: 499,
    rating: 4.2,
    reviewCount: 100,
    inStock: true,
    description: 'Ashwagandha is an Ayurvedic supplement.',
    imageSeed: 'seed',
    ...overrides,
  };
}

describe('filterAndSortProducts', () => {
  const products: Product[] = [
    makeProduct({ id: 'p1', name: 'Ashwagandha Capsules', price: 499, rating: 4.2, category: 'Herbal Supplements' }),
    makeProduct({ id: 'p2', name: 'Neem Face Wash', price: 199, rating: 3.5, category: 'Skin Care', inStock: false }),
    makeProduct({ id: 'p3', name: 'Triphala Powder', price: 299, rating: 4.8, category: 'Digestive Wellness' }),
  ];

  it('returns all products when filters are default', () => {
    expect(filterAndSortProducts(products, DEFAULT_PRODUCT_FILTERS)).toHaveLength(3);
  });

  it('filters by search across name/category/description', () => {
    const result = filterAndSortProducts(products, { ...DEFAULT_PRODUCT_FILTERS, search: 'neem' });
    expect(result.map((p) => p.id)).toEqual(['p2']);
  });

  it('filters by category (multi-select)', () => {
    const result = filterAndSortProducts(products, {
      ...DEFAULT_PRODUCT_FILTERS,
      categories: ['Skin Care', 'Digestive Wellness'],
    });
    expect(result.map((p) => p.id).sort()).toEqual(['p2', 'p3']);
  });

  it('filters by price range', () => {
    const result = filterAndSortProducts(products, { ...DEFAULT_PRODUCT_FILTERS, minPrice: 250, maxPrice: 500 });
    expect(result.map((p) => p.id).sort()).toEqual(['p1', 'p3']);
  });

  it('filters by minimum rating', () => {
    const result = filterAndSortProducts(products, { ...DEFAULT_PRODUCT_FILTERS, minRating: 4 });
    expect(result.map((p) => p.id).sort()).toEqual(['p1', 'p3']);
  });

  it('filters out-of-stock items when inStockOnly is set', () => {
    const result = filterAndSortProducts(products, { ...DEFAULT_PRODUCT_FILTERS, inStockOnly: true });
    expect(result.map((p) => p.id).sort()).toEqual(['p1', 'p3']);
  });

  it('sorts by price ascending', () => {
    const result = filterAndSortProducts(products, { ...DEFAULT_PRODUCT_FILTERS, sort: 'price-asc' });
    expect(result.map((p) => p.id)).toEqual(['p2', 'p3', 'p1']);
  });

  it('sorts by rating descending', () => {
    const result = filterAndSortProducts(products, { ...DEFAULT_PRODUCT_FILTERS, sort: 'rating-desc' });
    expect(result.map((p) => p.id)).toEqual(['p3', 'p1', 'p2']);
  });

  it('combines multiple filters together', () => {
    const result = filterAndSortProducts(products, {
      ...DEFAULT_PRODUCT_FILTERS,
      categories: ['Herbal Supplements', 'Digestive Wellness'],
      minRating: 4,
      sort: 'price-asc',
    });
    expect(result.map((p) => p.id)).toEqual(['p3', 'p1']);
  });

  it('returns an empty array when nothing matches', () => {
    const result = filterAndSortProducts(products, { ...DEFAULT_PRODUCT_FILTERS, search: 'nonexistent-xyz' });
    expect(result).toEqual([]);
  });

  it('handles an empty input list', () => {
    expect(filterAndSortProducts([], DEFAULT_PRODUCT_FILTERS)).toEqual([]);
  });
});
