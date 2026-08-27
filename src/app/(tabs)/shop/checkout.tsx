import { useRouter } from 'expo-router';

import { CheckoutSummaryScreen } from '@/modules/shop/screens/CheckoutSummaryScreen';

export default function CheckoutRoute() {
  const router = useRouter();
  return <CheckoutSummaryScreen onOrderPlaced={() => router.replace('/shop')} />;
}
