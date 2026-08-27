import NetInfo from '@react-native-community/netinfo';
import { focusManager, onlineManager } from '@tanstack/react-query';
import { AppState, type AppStateStatus } from 'react-native';

/**
 * Wires TanStack Query's connectivity/focus signals to real RN APIs, per the
 * library's documented React Native recipe. This is what makes queries
 * auto-pause while offline, auto-resume (and resume paused mutations) on
 * reconnect, and refetch-on-foreground work without any bespoke code.
 */
export function setupQueryPlatformIntegration(): () => void {
  // onlineManager.setEventListener itself returns void — it stores and later
  // invokes the cleanup returned by `setup` internally. We keep our own
  // reference to that same cleanup so this function's return value works too.
  let netInfoUnsubscribe: (() => void) | undefined;

  onlineManager.setEventListener((setOnline) => {
    netInfoUnsubscribe = NetInfo.addEventListener((state) => {
      setOnline(Boolean(state.isConnected && state.isInternetReachable !== false));
    });
    return netInfoUnsubscribe;
  });

  function onAppStateChange(status: AppStateStatus): void {
    focusManager.setFocused(status === 'active');
  }

  const appStateSubscription = AppState.addEventListener('change', onAppStateChange);

  return () => {
    netInfoUnsubscribe?.();
    appStateSubscription.remove();
  };
}
