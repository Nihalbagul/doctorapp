import { useRouter } from 'expo-router';

import { ProductListScreen } from '@/modules/shop/screens/ProductListScreen';

export default function ShopIndexRoute() {
  const router = useRouter();

  return (
    <ProductListScreen
      onSelectProduct={(productId) => router.push({ pathname: '/shop/product/[productId]', params: { productId } })}
      onOpenCart={() => router.push('/shop/cart')}
      onOpenWishlist={() => router.push('/shop/wishlist')}
    />
  );
}
