import { keepPreviousData, useInfiniteQuery, useQuery } from '@tanstack/react-query';
import { useMemo } from 'react';

import { getHealthRecordDetails, listHealthRecordsPage } from '../api/healthRecordsApi';
import type { HealthRecordFilters } from '../domain/types';

export function useHealthRecordsQuery(filters: HealthRecordFilters) {
  const query = useInfiniteQuery({
    queryKey: ['healthRecords', filters],
    queryFn: ({ pageParam }) => listHealthRecordsPage(filters, pageParam),
    initialPageParam: 0,
    getNextPageParam: (lastPage) => lastPage.nextOffset,
    placeholderData: keepPreviousData,
  });

  const records = useMemo(() => query.data?.pages.flatMap((page) => page.items) ?? [], [query.data]);

  return { ...query, records };
}

export function useHealthRecordDetailsQuery(recordId: string) {
  return useQuery({
    queryKey: ['healthRecordDetails', recordId],
    queryFn: () => getHealthRecordDetails(recordId),
    enabled: Boolean(recordId),
  });
}
