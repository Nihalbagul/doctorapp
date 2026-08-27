import { FlashList } from '@shopify/flash-list';
import { useCallback, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useDebouncedSearch } from '@/shared/hooks/useDebouncedSearch';
import { useTheme } from '@/shared/theme/ThemeProvider';
import { Button, EmptyState, ErrorState, Input, Skeleton } from '@/shared/ui';

import { ProductCard } from '../components/ProductCard';
import { ProductFilters } from '../components/ProductFilters';
import { SortSheet } from '../components/SortSheet';
import { DEFAULT_PRODUCT_FILTERS, type Product, type ProductFilters as ProductFiltersType } from '../domain/types';
import { useProductsInfiniteQuery } from '../hooks/useProductsInfiniteQuery';
import { selectCartItemCount, useCartStore } from '../store/cart.store';

interface ProductListScreenProps {
  onSelectProduct: (productId: string) => void;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
}

export function ProductListScreen({ onSelectProduct, onOpenCart, onOpenWishlist }: ProductListScreenProps) {
  const { palette, spacing } = useTheme();
  const insets = useSafeAreaInsets();

  const [searchInput, setSearchInput] = useState('');
  const [filters, setFilters] = useState<ProductFiltersType>(DEFAULT_PRODUCT_FILTERS);
  const [filtersVisible, setFiltersVisible] = useState(false);
  const [sortVisible, setSortVisible] = useState(false);

  const debouncedSearch = useDebouncedSearch(searchInput);
  const activeFilters = { ...filters, search: debouncedSearch };

  const { products, isLoading, isFetching, isError, error, refetch, fetchNextPage, hasNextPage, isFetchingNextPage } =
    useProductsInfiniteQuery(activeFilters);

  const cartCount = useCartStore(selectCartItemCount);

  const renderItem = useCallback(
    ({ item }: { item: Product }) => <ProductCard product={item} onPress={onSelectProduct} />,
    [onSelectProduct],
  );

  return (
    <View style={[styles.container, { backgroundColor: palette.background, paddingTop: insets.top }]}>
      <View style={{ padding: spacing.lg, gap: spacing.sm }}>
        <View>
          <Input
            accessibilityLabel="Search products"
            placeholder="Search products..."
            value={searchInput}
            onChangeText={setSearchInput}
          />
          {isFetching && !isLoading ? (
            <ActivityIndicator
              size="small"
              color={palette.textMuted}
              style={styles.searchSpinner}
              accessibilityLabel="Updating results"
            />
          ) : null}
        </View>
        <View style={{ flexDirection: 'row', gap: spacing.sm }}>
          <View style={{ flex: 1 }}>
            <Button label="Filters" variant="secondary" onPress={() => setFiltersVisible(true)} />
          </View>
          <View style={{ flex: 1 }}>
            <Button label="Sort" variant="secondary" onPress={() => setSortVisible(true)} />
          </View>
          <View style={{ flex: 1 }}>
            <Button label="Wishlist" variant="secondary" onPress={onOpenWishlist} />
          </View>
          <View style={{ flex: 1 }}>
            <Button label={`Cart (${cartCount})`} onPress={onOpenCart} />
          </View>
        </View>
      </View>

      {isLoading ? (
        <View style={{ padding: spacing.lg, flexDirection: 'row', flexWrap: 'wrap' }}>
          {Array.from({ length: 6 }).map((_, i) => (
            <View key={i} style={{ width: '48%', margin: '1%' }}>
              <Skeleton height={180} />
            </View>
          ))}
        </View>
      ) : isError ? (
        <ErrorState error={error} onRetry={refetch} />
      ) : products.length === 0 ? (
        <EmptyState title="No products found" message="Try adjusting your search or filters." />
      ) : (
        <FlashList
          data={products}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          numColumns={2}
          onEndReachedThreshold={0.5}
          onEndReached={() => hasNextPage && fetchNextPage()}
          ListFooterComponent={isFetchingNextPage ? <Text style={{ textAlign: 'center', padding: spacing.lg }}>Loading more...</Text> : null}
        />
      )}

      <ProductFilters visible={filtersVisible} filters={filters} onChange={setFilters} onClose={() => setFiltersVisible(false)} />
      <SortSheet
        visible={sortVisible}
        value={filters.sort}
        onChange={(sort) => setFilters((f) => ({ ...f, sort }))}
        onClose={() => setSortVisible(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  searchSpinner: { position: 'absolute', right: 12, top: 0, bottom: 0, justifyContent: 'center' },
});
