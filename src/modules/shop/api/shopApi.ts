import { request } from '@/shared/api/fakeNetworkClient';
import { getProductsDB } from '@/shared/mocks/db';

import { filterAndSortProducts } from '../domain/filterProducts';
import type { Product, ProductFilters } from '../domain/types';
import { productDetailsSchema, productPageSchema } from './schemas';

const PAGE_SIZE = 20;

export interface ProductPage {
  items: Product[];
  nextOffset: number | null;
  total: number;
}

export function listProductsPage(filters: ProductFilters, offset: number): Promise<ProductPage> {
  return request({
    key: 'products.list',
    schema: productPageSchema,
    run: () => {
      const filtered = filterAndSortProducts(getProductsDB(), filters);
      const items = filtered.slice(offset, offset + PAGE_SIZE);
      const nextOffset = offset + PAGE_SIZE < filtered.length ? offset + PAGE_SIZE : null;
      return { items, nextOffset, total: filtered.length };
    },
  });
}

export function getProductDetails(productId: string): Promise<Product> {
  return request({
    key: 'products.details',
    schema: productDetailsSchema,
    run: () => {
      const product = getProductsDB().find((p) => p.id === productId);
      if (!product) throw new Error(`Product ${productId} not found`);
      return product;
    },
  });
}
