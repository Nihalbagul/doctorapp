import { useQuery } from '@tanstack/react-query';

import { getProductDetails } from '../api/shopApi';

export function useProductDetailsQuery(productId: string) {
  return useQuery({
    queryKey: ['productDetails', productId],
    queryFn: () => getProductDetails(productId),
    enabled: Boolean(productId),
  });
}
