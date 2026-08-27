import { Stack } from 'expo-router';

import { ErrorBoundary } from '@/shared/errors/ErrorBoundary';

export default function ShopLayout() {
  return (
    <ErrorBoundary scope="shop">
      <Stack screenOptions={{ headerShown: true }}>
        <Stack.Screen name="index" options={{ title: 'Shop' }} />
        <Stack.Screen name="product/[productId]" options={{ title: 'Product' }} />
        <Stack.Screen name="cart" options={{ title: 'Cart' }} />
        <Stack.Screen name="wishlist" options={{ title: 'Wishlist' }} />
        <Stack.Screen name="checkout" options={{ title: 'Checkout Summary' }} />
      </Stack>
    </ErrorBoundary>
  );
}
