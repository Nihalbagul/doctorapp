import { keepPreviousData, useInfiniteQuery } from '@tanstack/react-query';
import { useMemo } from 'react';

import { listDoctorsPage } from '../api/consultationsApi';
import type { DoctorFilters } from '../domain/types';

export function useDoctorsQuery(filters: DoctorFilters) {
  const query = useInfiniteQuery({
    queryKey: ['doctors', filters],
    queryFn: ({ pageParam }) => listDoctorsPage(filters, pageParam),
    initialPageParam: 0,
    getNextPageParam: (lastPage) => lastPage.nextOffset,
    placeholderData: keepPreviousData,
  });

  const doctors = useMemo(() => query.data?.pages.flatMap((page) => page.items) ?? [], [query.data]);

  return { ...query, doctors };
}
