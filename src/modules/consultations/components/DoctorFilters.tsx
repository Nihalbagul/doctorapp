import { useTranslation } from 'react-i18next';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { Button, Sheet, Tag } from '@/shared/ui';
import { useTheme } from '@/shared/theme/ThemeProvider';
import { CITIES, SPECIALTIES } from '@/shared/mocks/generators/wordLists';

import type { DoctorFilters as DoctorFiltersType } from '../domain/types';
import { DEFAULT_DOCTOR_FILTERS } from '../domain/types';

interface DoctorFiltersProps {
  visible: boolean;
  filters: DoctorFiltersType;
  onChange: (filters: DoctorFiltersType) => void;
  onClose: () => void;
}

const RATING_OPTIONS = [4.5, 4, 3.5];

export function DoctorFilters({ visible, filters, onChange, onClose }: DoctorFiltersProps) {
  const { t } = useTranslation();
  const { spacing, typography } = useTheme();

  function toggleSpecialty(specialty: string) {
    const specialties = filters.specialties.includes(specialty)
      ? filters.specialties.filter((s) => s !== specialty)
      : [...filters.specialties, specialty];
    onChange({ ...filters, specialties });
  }

  function toggleCity(city: string) {
    onChange({ ...filters, city: filters.city === city ? null : city });
  }

  function toggleRating(rating: number) {
    onChange({ ...filters, minRating: filters.minRating === rating ? null : rating });
  }

  return (
    <Sheet visible={visible} onClose={onClose}>
      <ScrollView style={{ maxHeight: 420 }}>
        <Text style={[typography.subtitle, { marginBottom: spacing.sm }]}>Specialty</Text>
        <View style={styles.row}>
          {SPECIALTIES.map((specialty) => (
            <Tag
              key={specialty}
              label={specialty}
              selected={filters.specialties.includes(specialty)}
              onPress={() => toggleSpecialty(specialty)}
            />
          ))}
        </View>

        <Text style={[typography.subtitle, { marginTop: spacing.lg, marginBottom: spacing.sm }]}>City</Text>
        <View style={styles.row}>
          {CITIES.map((city) => (
            <Tag key={city} label={city} selected={filters.city === city} onPress={() => toggleCity(city)} />
          ))}
        </View>

        <Text style={[typography.subtitle, { marginTop: spacing.lg, marginBottom: spacing.sm }]}>Min Rating</Text>
        <View style={styles.row}>
          {RATING_OPTIONS.map((rating) => (
            <Tag
              key={rating}
              label={`${rating}+`}
              selected={filters.minRating === rating}
              onPress={() => toggleRating(rating)}
            />
          ))}
        </View>
      </ScrollView>

      <View style={{ flexDirection: 'row', gap: spacing.md, marginTop: spacing.lg }}>
        <View style={{ flex: 1 }}>
          <Button label="Clear" variant="secondary" onPress={() => onChange({ ...DEFAULT_DOCTOR_FILTERS, search: filters.search })} />
        </View>
        <View style={{ flex: 1 }}>
          <Button label={t('common.confirm')} onPress={onClose} />
        </View>
      </View>
    </Sheet>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
});
