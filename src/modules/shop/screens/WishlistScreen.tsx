import { FlashList } from '@shopify/flash-list';
import { useCallback } from 'react';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useTheme } from '@/shared/theme/ThemeProvider';
import { EmptyState } from '@/shared/ui';

import { WishlistRow } from '../components/WishlistRow';
import { useWishlistStore } from '../store/wishlist.store';

interface WishlistScreenProps {
  onSelectProduct: (productId: string) => void;
}

export function WishlistScreen({ onSelectProduct }: WishlistScreenProps) {
  const { palette } = useTheme();
  const insets = useSafeAreaInsets();
  const productIds = useWishlistStore((s) => s.productIds);

  const renderItem = useCallback(
    ({ item }: { item: string }) => <WishlistRow productId={item} onPress={onSelectProduct} />,
    [onSelectProduct],
  );

  if (productIds.length === 0) {
    return (
      <View style={{ flex: 1, backgroundColor: palette.background, paddingTop: insets.top, justifyContent: 'center' }}>
        <EmptyState title="Your wishlist is empty" message="Tap the heart on any product to save it here." />
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: palette.background, paddingTop: insets.top }}>
      <FlashList data={productIds} keyExtractor={(id) => id} renderItem={renderItem} numColumns={2} />
    </View>
  );
}
