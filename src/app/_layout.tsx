import { PersistQueryClientProvider } from '@tanstack/react-query-persist-client';
import { Stack, useRouter } from 'expo-router';
import { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';

import '@/shared/i18n';
import { ErrorBoundary } from '@/shared/errors/ErrorBoundary';
import { setupQueryPlatformIntegration } from '@/shared/query/onlineManager.setup';
import { persistOptions, queryClient } from '@/shared/query/persistOptions';
import { useSessionExpiredStore } from '@/shared/store/session.store';
import { ThemeProvider, useTheme } from '@/shared/theme/ThemeProvider';
import { ToastHost } from '@/shared/ui';

function SessionExpiredWatcher() {
  const isExpired = useSessionExpiredStore((s) => s.isExpired);
  const router = useRouter();

  useEffect(() => {
    if (isExpired) router.push('/session-expired');
  }, [isExpired, router]);

  return null;
}

function RootNavigator() {
  const { scheme } = useTheme();
  return (
    <>
      <StatusBar style={scheme === 'dark' ? 'light' : 'dark'} />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="session-expired" options={{ presentation: 'modal', headerShown: true, title: 'Session Expired' }} />
      </Stack>
      <ToastHost />
      <SessionExpiredWatcher />
    </>
  );
}

export default function RootLayout() {
  useEffect(() => setupQueryPlatformIntegration(), []);

  return (
    <ErrorBoundary scope="root">
      <PersistQueryClientProvider client={queryClient} persistOptions={persistOptions}>
        <ThemeProvider>
          <RootNavigator />
        </ThemeProvider>
      </PersistQueryClientProvider>
    </ErrorBoundary>
  );
}
