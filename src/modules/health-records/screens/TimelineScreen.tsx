import { FlashList } from '@shopify/flash-list';
import { useCallback, useMemo, useState } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useDebouncedSearch } from '@/shared/hooks/useDebouncedSearch';
import { useTheme } from '@/shared/theme/ThemeProvider';
import { Button, EmptyState, ErrorState, Input, Skeleton } from '@/shared/ui';

import { RecordFilters } from '../components/RecordFilters';
import { RecordListItem } from '../components/RecordListItem';
import { groupRecordsByMonth, type TimelineRow } from '../domain/groupRecordsByMonth';
import { DEFAULT_RECORD_FILTERS, type HealthRecordFilters } from '../domain/types';
import { useHealthRecordsQuery } from '../hooks/useHealthRecordsQuery';
import { TimelineSectionHeader } from '../components/TimelineSectionHeader';

interface TimelineScreenProps {
  onSelectRecord: (recordId: string) => void;
}

export function TimelineScreen({ onSelectRecord }: TimelineScreenProps) {
  const { palette, spacing } = useTheme();
  const insets = useSafeAreaInsets();

  const [searchInput, setSearchInput] = useState('');
  const [filters, setFilters] = useState<HealthRecordFilters>(DEFAULT_RECORD_FILTERS);
  const [filtersVisible, setFiltersVisible] = useState(false);

  const debouncedSearch = useDebouncedSearch(searchInput);
  const activeFilters = { ...filters, search: debouncedSearch };

  const {
    records,
    isLoading,
    isFetching,
    isError,
    error,
    refetch,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useHealthRecordsQuery(activeFilters);
  const rows = useMemo(() => groupRecordsByMonth(records), [records]);

  const renderItem = useCallback(
    ({ item }: { item: TimelineRow }) =>
      item.kind === 'header' ? (
        <TimelineSectionHeader label={item.label} />
      ) : (
        <RecordListItem record={item.record} onPress={onSelectRecord} />
      ),
    [onSelectRecord],
  );

  return (
    <View style={{ flex: 1, backgroundColor: palette.background, paddingTop: insets.top }}>
      <View style={{ padding: spacing.lg, gap: spacing.sm }}>
        <View>
          <Input accessibilityLabel="Search records" placeholder="Search records, tags..." value={searchInput} onChangeText={setSearchInput} />
          {isFetching && !isLoading ? (
            <ActivityIndicator
              size="small"
              color={palette.textMuted}
              style={{ position: 'absolute', right: 12, top: 0, bottom: 0, justifyContent: 'center' }}
              accessibilityLabel="Updating results"
            />
          ) : null}
        </View>
        <Button label="Filters" variant="secondary" onPress={() => setFiltersVisible(true)} />
      </View>

      {isLoading ? (
        <View style={{ padding: spacing.lg, gap: spacing.md }}>
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} height={56} />
          ))}
        </View>
      ) : isError ? (
        <ErrorState error={error} onRetry={refetch} />
      ) : rows.length === 0 ? (
        <EmptyState title="No health records found" message="Try adjusting your search or filters." />
      ) : (
        <FlashList
          data={rows}
          keyExtractor={(row) => row.key}
          renderItem={renderItem}
          getItemType={(row) => row.kind}
          onEndReachedThreshold={0.5}
          onEndReached={() => hasNextPage && fetchNextPage()}
          ListFooterComponent={
            isFetchingNextPage ? <Text style={{ textAlign: 'center', padding: spacing.lg }}>Loading more...</Text> : null
          }
        />
      )}

      <RecordFilters visible={filtersVisible} filters={filters} onChange={setFilters} onClose={() => setFiltersVisible(false)} />
    </View>
  );
}
