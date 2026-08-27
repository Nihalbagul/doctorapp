import type { Product, ProductFilters } from './types';

export function filterAndSortProducts(all: Product[], filters: ProductFilters): Product[] {
  const search = filters.search.trim().toLowerCase();

  const filtered = all.filter((product) => {
    if (search) {
      const haystack = `${product.name} ${product.category} ${product.description}`.toLowerCase();
      if (!haystack.includes(search)) return false;
    }
    if (filters.categories.length > 0 && !filters.categories.includes(product.category)) return false;
    if (filters.minPrice != null && product.price < filters.minPrice) return false;
    if (filters.maxPrice != null && product.price > filters.maxPrice) return false;
    if (filters.minRating != null && product.rating < filters.minRating) return false;
    if (filters.inStockOnly && !product.inStock) return false;
    return true;
  });

  return sortProducts(filtered, filters.sort);
}

function sortProducts(products: Product[], sort: ProductFilters['sort']): Product[] {
  const sorted = [...products];
  switch (sort) {
    case 'price-asc':
      return sorted.sort((a, b) => a.price - b.price);
    case 'price-desc':
      return sorted.sort((a, b) => b.price - a.price);
    case 'rating-desc':
      return sorted.sort((a, b) => b.rating - a.rating);
    case 'newest':
      return sorted.reverse();
    case 'relevance':
    default:
      return sorted;
  }
}
