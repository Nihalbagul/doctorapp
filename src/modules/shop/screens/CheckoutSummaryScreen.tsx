import { Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useTheme } from '@/shared/theme/ThemeProvider';
import { Button, Card, EmptyState } from '@/shared/ui';
import { formatCurrency } from '@/shared/utils/formatCurrency';
import { showToast } from '@/shared/store/toast.store';

import { computeCheckoutSummary } from '../domain/computeCheckoutSummary';
import { useCartStore } from '../store/cart.store';

interface CheckoutSummaryScreenProps {
  onOrderPlaced: () => void;
}

export function CheckoutSummaryScreen({ onOrderPlaced }: CheckoutSummaryScreenProps) {
  const { palette, spacing, typography } = useTheme();
  const insets = useSafeAreaInsets();
  const items = useCartStore((s) => s.items);
  const clear = useCartStore((s) => s.clear);
  const summary = computeCheckoutSummary(items);

  if (items.length === 0) {
    return (
      <View style={{ flex: 1, backgroundColor: palette.background, paddingTop: insets.top, justifyContent: 'center' }}>
        <EmptyState title="Nothing to check out" message="Your cart is empty." />
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: palette.background, paddingTop: insets.top, padding: spacing.lg, gap: spacing.lg }}>
      <Card>
        <Text style={[typography.subtitle, { marginBottom: spacing.sm }]}>Order Summary</Text>
        <Text style={typography.body}>{items.length} item(s)</Text>
        <View style={{ marginTop: spacing.md, gap: 4 }}>
          <Row label="Subtotal" value={summary.subtotal} />
          {summary.discount > 0 ? <Row label="Discount" value={-summary.discount} /> : null}
          <Row label="Shipping" value={summary.shipping} />
          <Row label="Tax" value={summary.tax} />
        </View>
        <View style={{ marginTop: spacing.md, flexDirection: 'row', justifyContent: 'space-between' }}>
          <Text style={typography.title}>Total</Text>
          <Text style={typography.title}>{formatCurrency(summary.total)}</Text>
        </View>
      </Card>

      <Button
        label="Place Order"
        onPress={() => {
          clear();
          showToast('Order placed (mock)', 'success');
          onOrderPlaced();
        }}
      />
    </View>
  );
}

function Row({ label, value }: { label: string; value: number }) {
  const { palette, typography } = useTheme();
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
      <Text style={[typography.body, { color: palette.textMuted }]}>{label}</Text>
      <Text style={[typography.body, { color: palette.text }]}>{formatCurrency(value)}</Text>
    </View>
  );
}
