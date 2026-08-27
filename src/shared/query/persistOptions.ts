import AsyncStorage from '@react-native-async-storage/async-storage';
import { createAsyncStoragePersister } from '@tanstack/query-async-storage-persister';
import type { PersistQueryClientOptions } from '@tanstack/react-query-persist-client';

import { queryClient } from './queryClient';

const asyncStoragePersister = createAsyncStoragePersister({
  storage: AsyncStorage,
  key: 'amrutam-query-cache',
});

/**
 * Doctors, products, and health records are all paginated (`useInfiniteQuery`,
 * ~20-30 items/page) specifically so their list queries are safe to persist.
 * The original single-shot list queries returned the whole filtered dataset
 * (up to 5k/10k records as one JSON array) — serializing that hit Android's
 * AsyncStorage/SQLite ~2MB per-row limit ("Row too big to fit into
 * CursorWindow") during testing, a real bug pagination fixes at the root
 * rather than by excluding these roots from persistence. The persisted
 * footprint for each still grows with however far a session scrolled before
 * backgrounding, but that's bounded by realistic usage rather than
 * guaranteed to blow the limit on the very first broad/empty-filter fetch.
 * Per-item detail queries and slots stay excluded: they multiply per item
 * viewed and slots are already short-lived (30s staleTime), so persisting
 * them across a cold start isn't worth the risk.
 */
const PERSISTABLE_QUERY_ROOTS = ['products', 'doctors', 'healthRecords'];

export const persistOptions: Omit<PersistQueryClientOptions, 'queryClient'> = {
  persister: asyncStoragePersister,
  maxAge: 24 * 60 * 60 * 1000,
  dehydrateOptions: {
    shouldDehydrateQuery: (query) => {
      const root = query.queryKey[0];
      return typeof root === 'string' && PERSISTABLE_QUERY_ROOTS.includes(root);
    },
  },
};

export { queryClient };
