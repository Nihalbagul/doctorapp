import { useEffect, useRef } from 'react';
import { AppState, type AppStateStatus } from 'react-native';

/** Invokes `onForeground` whenever the app transitions from background/inactive to active. */
export function useAppStateFocus(onForeground: () => void): void {
  const callbackRef = useRef(onForeground);
  callbackRef.current = onForeground;

  useEffect(() => {
    let previous: AppStateStatus = AppState.currentState;
    const subscription = AppState.addEventListener('change', (next) => {
      if (previous.match(/inactive|background/) && next === 'active') {
        callbackRef.current();
      }
      previous = next;
    });
    return () => subscription.remove();
  }, []);
}
