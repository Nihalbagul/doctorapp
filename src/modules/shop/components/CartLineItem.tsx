import { memo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useTheme } from '@/shared/theme/ThemeProvider';
import { formatCurrency } from '@/shared/utils/formatCurrency';

import { useCartStore } from '../store/cart.store';
import type { CartItem } from '../domain/types';

interface CartLineItemProps {
  item: CartItem;
  productName: string;
}

function CartLineItemBase({ item, productName }: CartLineItemProps) {
  const { palette, spacing, radius, typography } = useTheme();
  const setQty = useCartStore((s) => s.setQty);
  const removeItem = useCartStore((s) => s.removeItem);

  return (
    <View style={[styles.row, { borderColor: palette.border, paddingVertical: spacing.md }]}>
      <View style={{ flex: 1 }}>
        <Text style={[typography.body, { color: palette.text }]} numberOfLines={1}>
          {productName}
        </Text>
        <Text style={[typography.caption, { color: palette.textMuted, marginTop: 2 }]}>
          {formatCurrency(item.unitPriceSnapshot)} each
        </Text>
      </View>

      <View style={[styles.stepper, { borderRadius: radius.sm, borderColor: palette.border }]}>
        <Pressable
          onPress={() => setQty(item.productId, item.qty - 1)}
          accessibilityRole="button"
          accessibilityLabel="Decrease quantity"
          style={styles.stepperButton}
        >
          <Text style={typography.subtitle}>−</Text>
        </Pressable>
        <Text style={[typography.body, { color: palette.text, minWidth: 24, textAlign: 'center' }]}>{item.qty}</Text>
        <Pressable
          onPress={() => setQty(item.productId, item.qty + 1)}
          accessibilityRole="button"
          accessibilityLabel="Increase quantity"
          style={styles.stepperButton}
        >
          <Text style={typography.subtitle}>+</Text>
        </Pressable>
      </View>

      <Pressable onPress={() => removeItem(item.productId)} accessibilityRole="button" accessibilityLabel="Remove item" style={{ marginLeft: spacing.md }}>
        <Text style={{ color: palette.danger }}>Remove</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', borderBottomWidth: StyleSheet.hairlineWidth },
  stepper: { flexDirection: 'row', alignItems: 'center', borderWidth: StyleSheet.hairlineWidth },
  stepperButton: { paddingHorizontal: 10, paddingVertical: 4, minWidth: 32, alignItems: 'center' },
});

export const CartLineItem = memo(CartLineItemBase);
