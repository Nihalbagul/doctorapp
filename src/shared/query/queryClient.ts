import { MutationCache, QueryCache, QueryClient } from '@tanstack/react-query';

import { logger } from '@/shared/logging/logger';
import { AuthExpiredError, isApiError } from '@/shared/api/errors';
import { useSessionExpiredStore } from '@/shared/store/session.store';

const log = logger.child('query');

function handleGlobalError(error: unknown): void {
  if (error instanceof AuthExpiredError) {
    // Guarded so simultaneous failing queries only trigger the modal once.
    useSessionExpiredStore.getState().trigger();
    return;
  }
  if (isApiError(error)) {
    log.warn(`Query/mutation failed: ${error.code}`, { message: error.message });
  }
}

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: (failureCount, error) => {
        if (isApiError(error) && !error.retryable) return false;
        return failureCount < 2;
      },
      retryDelay: (attempt) => Math.min(1000 * 2 ** attempt, 5000),
      staleTime: 60 * 1000,
      gcTime: 24 * 60 * 60 * 1000,
    },
    mutations: {
      retry: false,
      networkMode: 'offlineFirst',
    },
  },
  queryCache: new QueryCache({
    onError: handleGlobalError,
  }),
  mutationCache: new MutationCache({
    onError: handleGlobalError,
  }),
});
