import { ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useTheme } from '@/shared/theme/ThemeProvider';
import { Button, EmptyState } from '@/shared/ui';
import { formatCurrency } from '@/shared/utils/formatCurrency';

import { CartLineItem } from '../components/CartLineItem';
import { computeCheckoutSummary } from '../domain/computeCheckoutSummary';
import type { CartItem } from '../domain/types';
import { useProductDetailsQuery } from '../hooks/useProductDetailsQuery';
import { useCartStore } from '../store/cart.store';

interface CartScreenProps {
  onCheckout: () => void;
}

function CartRow({ item }: { item: CartItem }) {
  const query = useProductDetailsQuery(item.productId);
  return <CartLineItem item={item} productName={query.data?.name ?? '...'} />;
}

export function CartScreen({ onCheckout }: CartScreenProps) {
  const { palette, spacing, typography } = useTheme();
  const insets = useSafeAreaInsets();
  const items = useCartStore((s) => s.items);
  const summary = computeCheckoutSummary(items);

  if (items.length === 0) {
    return (
      <View style={{ flex: 1, backgroundColor: palette.background, paddingTop: insets.top, justifyContent: 'center' }}>
        <EmptyState title="Your cart is empty" message="Add products from the shop to see them here." />
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: palette.background, paddingTop: insets.top }}>
      <ScrollView contentContainerStyle={{ padding: spacing.lg }}>
        {items.map((item) => (
          <CartRow key={item.productId} item={item} />
        ))}
      </ScrollView>

      <View style={{ padding: spacing.lg, borderTopWidth: 1, borderTopColor: palette.border, gap: spacing.xs }}>
        <SummaryRow label="Subtotal" value={summary.subtotal} />
        {summary.discount > 0 ? <SummaryRow label="Discount" value={-summary.discount} /> : null}
        <SummaryRow label="Shipping" value={summary.shipping} />
        <SummaryRow label="Tax" value={summary.tax} />
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: spacing.xs }}>
          <Text style={typography.subtitle}>Total</Text>
          <Text style={[typography.subtitle, { color: palette.text }]}>{formatCurrency(summary.total)}</Text>
        </View>
        <View style={{ marginTop: spacing.md }}>
          <Button label="Checkout Summary" onPress={onCheckout} />
        </View>
      </View>
    </View>
  );
}

function SummaryRow({ label, value }: { label: string; value: number }) {
  const { palette, typography } = useTheme();
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
      <Text style={[typography.body, { color: palette.textMuted }]}>{label}</Text>
      <Text style={[typography.body, { color: palette.text }]}>{formatCurrency(value)}</Text>
    </View>
  );
}
