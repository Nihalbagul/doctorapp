import { FlashList } from '@shopify/flash-list';
import { useCallback, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useDebouncedSearch } from '@/shared/hooks/useDebouncedSearch';
import { useTheme } from '@/shared/theme/ThemeProvider';
import { Button, EmptyState, ErrorState, Input, Skeleton } from '@/shared/ui';

import { DoctorFilters } from '../components/DoctorFilters';
import { DoctorListItem } from '../components/DoctorListItem';
import { DEFAULT_DOCTOR_FILTERS, type Doctor, type DoctorFilters as DoctorFiltersType } from '../domain/types';
import { useDoctorsQuery } from '../hooks/useDoctorsQuery';

interface DoctorListScreenProps {
  onSelectDoctor: (doctorId: string) => void;
  onViewUpcoming: () => void;
}

export function DoctorListScreen({ onSelectDoctor, onViewUpcoming }: DoctorListScreenProps) {
  const { t } = useTranslation();
  const { palette, spacing } = useTheme();
  const insets = useSafeAreaInsets();

  const [searchInput, setSearchInput] = useState('');
  const [filters, setFilters] = useState<DoctorFiltersType>(DEFAULT_DOCTOR_FILTERS);
  const [filtersVisible, setFiltersVisible] = useState(false);

  const debouncedSearch = useDebouncedSearch(searchInput);
  const activeFilters = { ...filters, search: debouncedSearch };

  const {
    doctors,
    isLoading,
    isFetching,
    isError,
    error,
    refetch,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useDoctorsQuery(activeFilters);

  const renderItem = useCallback(
    ({ item }: { item: Doctor }) => <DoctorListItem doctor={item} onPress={onSelectDoctor} />,
    [onSelectDoctor],
  );

  return (
    <View style={[styles.container, { backgroundColor: palette.background, paddingTop: insets.top }]}>
      <View style={{ padding: spacing.lg, gap: spacing.sm }}>
        <View>
          <Input
            accessibilityLabel={t('consultations.searchPlaceholder')}
            placeholder={t('consultations.searchPlaceholder')}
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
            <Button label={t('consultations.filters')} variant="secondary" onPress={() => setFiltersVisible(true)} />
          </View>
          <View style={{ flex: 1 }}>
            <Button label={t('consultations.upcoming')} variant="secondary" onPress={onViewUpcoming} />
          </View>
        </View>
      </View>

      {isLoading ? (
        <View style={{ padding: spacing.lg, gap: spacing.md }}>
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} height={64} />
          ))}
        </View>
      ) : isError ? (
        <ErrorState error={error} onRetry={refetch} />
      ) : doctors.length === 0 ? (
        <EmptyState title="No doctors found" message="Try adjusting your search or filters." />
      ) : (
        <FlashList
          data={doctors}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          onEndReachedThreshold={0.5}
          onEndReached={() => hasNextPage && fetchNextPage()}
          ListFooterComponent={
            isFetchingNextPage ? <Text style={{ textAlign: 'center', padding: spacing.lg }}>Loading more...</Text> : null
          }
        />
      )}

      <DoctorFilters
        visible={filtersVisible}
        filters={filters}
        onChange={setFilters}
        onClose={() => setFiltersVisible(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  searchSpinner: { position: 'absolute', right: 12, top: 0, bottom: 0, justifyContent: 'center' },
});
