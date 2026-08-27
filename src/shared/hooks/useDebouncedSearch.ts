import { useEffect, useState } from 'react';

/** Debounces a fast-changing search string before it's used as a query key / filter input. */
export function useDebouncedSearch(value: string, delayMs = 300): string {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delayMs);
    return () => clearTimeout(timer);
  }, [value, delayMs]);

  return debounced;
}
