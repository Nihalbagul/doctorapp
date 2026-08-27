import { useRouter } from 'expo-router';

import { CartScreen } from '@/modules/shop/screens/CartScreen';

export default function CartRoute() {
  const router = useRouter();
  return <CartScreen onCheckout={() => router.push('/(tabs)/shop/checkout')} />;
}
