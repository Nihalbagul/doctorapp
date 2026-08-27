export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  rating: number; // 0-5
  reviewCount: number;
  inStock: boolean;
  description: string;
  imageSeed: string;
}

export type SortOption = 'relevance' | 'price-asc' | 'price-desc' | 'rating-desc' | 'newest';

export interface ProductFilters {
  search: string;
  categories: string[];
  minPrice: number | null;
  maxPrice: number | null;
  minRating: number | null;
  inStockOnly: boolean;
  sort: SortOption;
}

export const DEFAULT_PRODUCT_FILTERS: ProductFilters = {
  search: '',
  categories: [],
  minPrice: null,
  maxPrice: null,
  minRating: null,
  inStockOnly: false,
  sort: 'relevance',
};

export interface CartItem {
  productId: string;
  qty: number;
  unitPriceSnapshot: number;
}
