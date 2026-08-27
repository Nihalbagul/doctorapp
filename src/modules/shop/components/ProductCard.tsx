import { memo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useTheme } from '@/shared/theme/ThemeProvider';
import { Badge } from '@/shared/ui';
import { formatCurrency } from '@/shared/utils/formatCurrency';
import { tintForSeed } from '@/shared/utils/seedColor';

import { iconForCategory } from '../domain/categoryVisuals';
import { useWishlistStore } from '../store/wishlist.store';
import type { Product } from '../domain/types';

interface ProductCardProps {
  product: Product;
  onPress: (productId: string) => void;
}

function ProductCardBase({ product, onPress }: ProductCardProps) {
  const { palette, scheme, spacing, radius, typography } = useTheme();
  const isWishlisted = useWishlistStore((s) => s.productIds.includes(product.id));
  const toggleWishlist = useWishlistStore((s) => s.toggle);

  return (
    <Pressable
      onPress={() => onPress(product.id)}
      accessibilityRole="button"
      accessibilityLabel={`${product.name}, ${formatCurrency(product.price)}`}
      style={[
        styles.card,
        { backgroundColor: palette.surface, borderColor: palette.border, borderRadius: radius.lg, padding: spacing.md },
      ]}
    >
      <View
        style={[
          styles.imagePlaceholder,
          { backgroundColor: tintForSeed(product.imageSeed, scheme), borderRadius: radius.md },
        ]}
      >
        <Text style={styles.imageIcon}>{iconForCategory(product.category)}</Text>
      </View>
      <Pressable
        onPress={() => toggleWishlist(product.id)}
        accessibilityRole="button"
        accessibilityLabel={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
        hitSlop={8}
        style={styles.wishlistButton}
      >
        <Text style={{ fontSize: 18 }}>{isWishlisted ? '♥' : '♡'}</Text>
      </Pressable>
      <Text style={[typography.body, { color: palette.text, marginTop: spacing.sm }]} numberOfLines={2}>
        {product.name}
      </Text>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: spacing.xs }}>
        <Text style={[typography.subtitle, { color: palette.text }]}>{formatCurrency(product.price)}</Text>
        {!product.inStock ? <Badge label="Out of stock" tone="danger" /> : null}
      </View>
      <Text style={[typography.caption, { color: palette.textMuted }]}>★ {product.rating.toFixed(1)} ({product.reviewCount})</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { flex: 1, borderWidth: StyleSheet.hairlineWidth, margin: 6 },
  imagePlaceholder: { width: '100%', aspectRatio: 1, alignItems: 'center', justifyContent: 'center' },
  imageIcon: { fontSize: 36 },
  wishlistButton: { position: 'absolute', top: 12, right: 12 },
});

export const ProductCard = memo(ProductCardBase);
