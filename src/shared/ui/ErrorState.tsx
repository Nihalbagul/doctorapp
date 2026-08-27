import { memo } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { refreshSession } from '@/shared/api/session';
import { isApiError } from '@/shared/api/errors';
import { useSessionExpiredStore } from '@/shared/store/session.store';
import { useTheme } from '@/shared/theme/ThemeProvider';

import { Button } from './Button';

interface ErrorStateProps {
  error: unknown;
  onRetry?: () => void;
}

function describeError(error: unknown): string {
  if (isApiError(error)) {
    switch (error.code) {
      case 'NETWORK_TIMEOUT':
        return 'The request took too long. Check your connection and try again.';
      case 'NETWORK_FAILURE':
        return 'We couldn’t reach the server. Please try again.';
      case 'INVALID_RESPONSE':
        return 'We received an unexpected response. Please try again.';
      case 'AUTH_EXPIRED':
        return 'Your session has expired.';
    }
  }
  return 'Something went wrong. Please try again.';
}

function ErrorStateBase({ error, onRetry }: ErrorStateProps) {
  const { palette, spacing, typography } = useTheme();
  const isAuthExpired = isApiError(error) && error.code === 'AUTH_EXPIRED';

  async function handleReSignIn(): Promise<void> {
    await refreshSession();
    useSessionExpiredStore.getState().clear();
    onRetry?.();
  }

  return (
    <View style={[styles.container, { padding: spacing.xxl }]}>
      <Text style={[typography.subtitle, { color: palette.danger, textAlign: 'center' }]}>
        {describeError(error)}
      </Text>
      {isAuthExpired ? (
        <View style={{ marginTop: spacing.lg }}>
          <Button label="Sign in again" onPress={handleReSignIn} variant="secondary" />
        </View>
      ) : onRetry ? (
        <View style={{ marginTop: spacing.lg }}>
          <Button label="Retry" onPress={onRetry} variant="secondary" />
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', justifyContent: 'center' },
});

export const ErrorState = memo(ErrorStateBase);
