import { act, renderHook } from '@testing-library/react-native';

import { useDebouncedSearch } from './useDebouncedSearch';

jest.useFakeTimers();

describe('useDebouncedSearch', () => {
  it('returns the initial value immediately', () => {
    const { result } = renderHook(() => useDebouncedSearch('initial', 300));
    expect(result.current).toBe('initial');
  });

  it('does not update before the delay elapses', () => {
    const { result, rerender } = renderHook(({ value }: { value: string }) => useDebouncedSearch(value, 300), {
      initialProps: { value: 'a' },
    });

    rerender({ value: 'ab' });
    act(() => {
      jest.advanceTimersByTime(200);
    });

    expect(result.current).toBe('a');
  });

  it('updates once the delay elapses', () => {
    const { result, rerender } = renderHook(({ value }: { value: string }) => useDebouncedSearch(value, 300), {
      initialProps: { value: 'a' },
    });

    rerender({ value: 'ab' });
    act(() => {
      jest.advanceTimersByTime(300);
    });

    expect(result.current).toBe('ab');
  });

  it('resets the timer on rapid successive changes', () => {
    const { result, rerender } = renderHook(({ value }: { value: string }) => useDebouncedSearch(value, 300), {
      initialProps: { value: 'a' },
    });

    rerender({ value: 'ab' });
    act(() => {
      jest.advanceTimersByTime(200);
    });
    rerender({ value: 'abc' });
    act(() => {
      jest.advanceTimersByTime(200);
    });

    expect(result.current).toBe('a');

    act(() => {
      jest.advanceTimersByTime(100);
    });

    expect(result.current).toBe('abc');
  });
});
