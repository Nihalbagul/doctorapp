import { useRouter } from 'expo-router';

import { WishlistScreen } from '@/modules/shop/screens/WishlistScreen';

export default function WishlistRoute() {
  const router = useRouter();
  return (
    <WishlistScreen
      onSelectProduct={(productId) => router.push({ pathname: '/shop/product/[productId]', params: { productId } })}
    />
  );
}
