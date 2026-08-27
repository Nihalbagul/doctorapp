import { ScrollView, Switch, Text, View } from 'react-native';

import { PRODUCT_CATEGORIES } from '@/shared/mocks/generators/wordLists';
import { useTheme } from '@/shared/theme/ThemeProvider';
import { Button, Sheet, Tag } from '@/shared/ui';

import { DEFAULT_PRODUCT_FILTERS, type ProductFilters as ProductFiltersType } from '../domain/types';

interface ProductFiltersProps {
  visible: boolean;
  filters: ProductFiltersType;
  onChange: (filters: ProductFiltersType) => void;
  onClose: () => void;
}

const RATING_OPTIONS = [4.5, 4, 3.5, 3];
const PRICE_BUCKETS: Array<{ label: string; min: number | null; max: number | null }> = [
  { label: 'Under ₹300', min: null, max: 300 },
  { label: '₹300–₹800', min: 300, max: 800 },
  { label: '₹800+', min: 800, max: null },
];

export function ProductFilters({ visible, filters, onChange, onClose }: ProductFiltersProps) {
  const { spacing, typography } = useTheme();

  function toggleCategory(category: string) {
    const categories = filters.categories.includes(category)
      ? filters.categories.filter((c) => c !== category)
      : [...filters.categories, category];
    onChange({ ...filters, categories });
  }

  function togglePriceBucket(bucket: (typeof PRICE_BUCKETS)[number]) {
    const isActive = filters.minPrice === bucket.min && filters.maxPrice === bucket.max;
    onChange({ ...filters, minPrice: isActive ? null : bucket.min, maxPrice: isActive ? null : bucket.max });
  }

  function toggleRating(rating: number) {
    onChange({ ...filters, minRating: filters.minRating === rating ? null : rating });
  }

  return (
    <Sheet visible={visible} onClose={onClose}>
      <ScrollView style={{ maxHeight: 460 }}>
        <Text style={[typography.subtitle, { marginBottom: spacing.sm }]}>Category</Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          {PRODUCT_CATEGORIES.map((category) => (
            <Tag
              key={category}
              label={category}
              selected={filters.categories.includes(category)}
              onPress={() => toggleCategory(category)}
            />
          ))}
        </View>

        <Text style={[typography.subtitle, { marginTop: spacing.lg, marginBottom: spacing.sm }]}>Price</Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          {PRICE_BUCKETS.map((bucket) => (
            <Tag
              key={bucket.label}
              label={bucket.label}
              selected={filters.minPrice === bucket.min && filters.maxPrice === bucket.max}
              onPress={() => togglePriceBucket(bucket)}
            />
          ))}
        </View>

        <Text style={[typography.subtitle, { marginTop: spacing.lg, marginBottom: spacing.sm }]}>Min Rating</Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          {RATING_OPTIONS.map((rating) => (
            <Tag key={rating} label={`${rating}+`} selected={filters.minRating === rating} onPress={() => toggleRating(rating)} />
          ))}
        </View>

        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: spacing.lg }}>
          <Text style={typography.body}>In stock only</Text>
          <Switch value={filters.inStockOnly} onValueChange={(v) => onChange({ ...filters, inStockOnly: v })} />
        </View>
      </ScrollView>

      <View style={{ flexDirection: 'row', gap: spacing.md, marginTop: spacing.lg }}>
        <View style={{ flex: 1 }}>
          <Button label="Clear" variant="secondary" onPress={() => onChange({ ...DEFAULT_PRODUCT_FILTERS, search: filters.search, sort: filters.sort })} />
        </View>
        <View style={{ flex: 1 }}>
          <Button label="Apply" onPress={onClose} />
        </View>
      </View>
    </Sheet>
  );
}
