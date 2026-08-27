import { Text } from 'react-native';

import { useTheme } from '@/shared/theme/ThemeProvider';
import { ListItem, Sheet } from '@/shared/ui';

import type { SortOption } from '../domain/types';

interface SortSheetProps {
  visible: boolean;
  value: SortOption;
  onChange: (value: SortOption) => void;
  onClose: () => void;
}

const OPTIONS: Array<{ value: SortOption; label: string }> = [
  { value: 'relevance', label: 'Relevance' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating-desc', label: 'Rating' },
  { value: 'newest', label: 'Newest' },
];

export function SortSheet({ visible, value, onChange, onClose }: SortSheetProps) {
  const { typography, spacing } = useTheme();

  return (
    <Sheet visible={visible} onClose={onClose}>
      <Text style={[typography.subtitle, { marginBottom: spacing.sm }]}>Sort by</Text>
      {OPTIONS.map((option) => (
        <ListItem
          key={option.value}
          title={option.label}
          trailing={value === option.value ? <Text>✓</Text> : undefined}
          onPress={() => {
            onChange(option.value);
            onClose();
          }}
        />
      ))}
    </Sheet>
  );
}
