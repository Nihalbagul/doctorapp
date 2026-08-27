import { keepPreviousData, useInfiniteQuery } from '@tanstack/react-query';
import { useMemo } from 'react';

import { listProductsPage } from '../api/shopApi';
import type { ProductFilters } from '../domain/types';

export function useProductsInfiniteQuery(filters: ProductFilters) {
  const query = useInfiniteQuery({
    queryKey: ['products', filters],
    queryFn: ({ pageParam }) => listProductsPage(filters, pageParam),
    initialPageParam: 0,
    getNextPageParam: (lastPage) => lastPage.nextOffset,
    placeholderData: keepPreviousData,
  });

  const products = useMemo(() => query.data?.pages.flatMap((page) => page.items) ?? [], [query.data]);

  return { ...query, products };
}
