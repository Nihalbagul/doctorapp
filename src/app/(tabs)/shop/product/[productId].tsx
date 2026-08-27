import { useLocalSearchParams } from 'expo-router';

import { ProductDetailsScreen } from '@/modules/shop/screens/ProductDetailsScreen';

export default function ProductDetailsRoute() {
  const { productId } = useLocalSearchParams<{ productId: string }>();
  return <ProductDetailsScreen productId={productId} />;
}
