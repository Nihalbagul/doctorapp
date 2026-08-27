import { useTranslation } from 'react-i18next';
import { ScrollView, Text, View } from 'react-native';

import { TAGS } from '@/shared/mocks/generators/wordLists';
import { useTheme } from '@/shared/theme/ThemeProvider';
import { Button, Sheet, Tag } from '@/shared/ui';

import { RECORD_RENDER_INFO } from '../domain/recordRenderers';
import { DEFAULT_RECORD_FILTERS, type HealthRecordFilters, type HealthRecordType } from '../domain/types';

interface RecordFiltersProps {
  visible: boolean;
  filters: HealthRecordFilters;
  onChange: (filters: HealthRecordFilters) => void;
  onClose: () => void;
}

const ALL_TYPES = Object.keys(RECORD_RENDER_INFO) as HealthRecordType[];

export function RecordFilters({ visible, filters, onChange, onClose }: RecordFiltersProps) {
  const { t } = useTranslation();
  const { spacing, typography } = useTheme();

  function toggleType(type: HealthRecordType) {
    const types = filters.types.includes(type) ? filters.types.filter((t2) => t2 !== type) : [...filters.types, type];
    onChange({ ...filters, types });
  }

  function toggleTag(tag: string) {
    const tags = filters.tags.includes(tag) ? filters.tags.filter((t2) => t2 !== tag) : [...filters.tags, tag];
    onChange({ ...filters, tags });
  }

  return (
    <Sheet visible={visible} onClose={onClose}>
      <ScrollView style={{ maxHeight: 420 }}>
        <Text style={[typography.subtitle, { marginBottom: spacing.sm }]}>Record Type</Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          {ALL_TYPES.map((type) => (
            <Tag key={type} label={t(RECORD_RENDER_INFO[type].labelKey)} selected={filters.types.includes(type)} onPress={() => toggleType(type)} />
          ))}
        </View>

        <Text style={[typography.subtitle, { marginTop: spacing.lg, marginBottom: spacing.sm }]}>Tags</Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          {TAGS.map((tag) => (
            <Tag key={tag} label={tag} selected={filters.tags.includes(tag)} onPress={() => toggleTag(tag)} />
          ))}
        </View>
      </ScrollView>

      <View style={{ flexDirection: 'row', gap: spacing.md, marginTop: spacing.lg }}>
        <View style={{ flex: 1 }}>
          <Button label="Clear" variant="secondary" onPress={() => onChange({ ...DEFAULT_RECORD_FILTERS, search: filters.search })} />
        </View>
        <View style={{ flex: 1 }}>
          <Button label="Apply" onPress={onClose} />
        </View>
      </View>
    </Sheet>
  );
}
