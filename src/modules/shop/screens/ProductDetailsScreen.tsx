import { ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useTheme } from '@/shared/theme/ThemeProvider';
import { Badge, Button, ErrorState, Skeleton } from '@/shared/ui';
import { formatCurrency } from '@/shared/utils/formatCurrency';
import { showToast } from '@/shared/store/toast.store';
import { tintForSeed } from '@/shared/utils/seedColor';

import { iconForCategory } from '../domain/categoryVisuals';
import { useProductDetailsQuery } from '../hooks/useProductDetailsQuery';
import { useCartStore } from '../store/cart.store';
import { useWishlistStore } from '../store/wishlist.store';

interface ProductDetailsScreenProps {
  productId: string;
}

export function ProductDetailsScreen({ productId }: ProductDetailsScreenProps) {
  const { palette, scheme, spacing, radius, typography } = useTheme();
  const insets = useSafeAreaInsets();
  const query = useProductDetailsQuery(productId);
  const addItem = useCartStore((s) => s.addItem);
  const isWishlisted = useWishlistStore((s) => s.productIds.includes(productId));
  const toggleWishlist = useWishlistStore((s) => s.toggle);

  if (query.isLoading) {
    return (
      <View style={{ padding: spacing.lg, paddingTop: insets.top + spacing.lg, gap: spacing.md }}>
        <Skeleton height={240} />
        <Skeleton height={24} width="70%" />
        <Skeleton height={18} width="40%" />
      </View>
    );
  }

  if (query.isError || !query.data) {
    return <ErrorState error={query.error} onRetry={query.refetch} />;
  }

  const product = query.data;

  return (
    <View style={{ flex: 1, backgroundColor: palette.background }}>
      <ScrollView style={{ paddingTop: insets.top }} contentContainerStyle={{ padding: spacing.lg, gap: spacing.md }}>
        <View
          style={{
            width: '100%',
            aspectRatio: 1,
            backgroundColor: tintForSeed(product.imageSeed, scheme),
            borderRadius: radius.lg,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Text style={{ fontSize: 72 }}>{iconForCategory(product.category)}</Text>
        </View>

        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <Text style={[typography.title, { color: palette.text, flex: 1 }]}>{product.name}</Text>
          <Button label={isWishlisted ? '♥' : '♡'} variant="secondary" onPress={() => toggleWishlist(product.id)} />
        </View>

        <Text style={[typography.body, { color: palette.textMuted }]}>{product.category}</Text>
        <Text style={[typography.subtitle, { color: palette.text }]}>★ {product.rating.toFixed(1)} ({product.reviewCount} reviews)</Text>
        <Text style={[typography.title, { color: palette.text }]}>{formatCurrency(product.price)}</Text>

        {!product.inStock ? <Badge label="Out of stock" tone="danger" /> : null}

        <Text style={[typography.body, { color: palette.text }]}>{product.description}</Text>
      </ScrollView>

      <View
        style={{
          padding: spacing.lg,
          paddingBottom: Math.max(insets.bottom, spacing.lg),
          borderTopWidth: 1,
          borderTopColor: palette.border,
          backgroundColor: palette.background,
        }}
      >
        <Button
          label="Add to Cart"
          disabled={!product.inStock}
          onPress={() => {
            addItem(product.id, product.price);
            showToast('Added to cart', 'success');
          }}
        />
      </View>
    </View>
  );
}
