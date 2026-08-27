import { memo } from 'react';

import { Skeleton } from '@/shared/ui';

import { useProductDetailsQuery } from '../hooks/useProductDetailsQuery';
import { ProductCard } from './ProductCard';

interface WishlistRowProps {
  productId: string;
  onPress: (productId: string) => void;
}

function WishlistRowBase({ productId, onPress }: WishlistRowProps) {
  const query = useProductDetailsQuery(productId);
  if (!query.data) return <Skeleton height={220} style={{ margin: 6 }} />;
  return <ProductCard product={query.data} onPress={onPress} />;
}

export const WishlistRow = memo(WishlistRowBase);
