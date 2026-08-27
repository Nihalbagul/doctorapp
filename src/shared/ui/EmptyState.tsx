import { memo } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { useTheme } from '@/shared/theme/ThemeProvider';

interface EmptyStateProps {
  title: string;
  message?: string;
}

function EmptyStateBase({ title, message }: EmptyStateProps) {
  const { palette, spacing, typography } = useTheme();
  return (
    <View style={[styles.container, { padding: spacing.xxl }]} accessibilityRole="text">
      <Text style={[typography.subtitle, { color: palette.text, textAlign: 'center' }]}>{title}</Text>
      {message ? (
        <Text style={[typography.body, { color: palette.textMuted, textAlign: 'center', marginTop: spacing.xs }]}>
          {message}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', justifyContent: 'center' },
});

export const EmptyState = memo(EmptyStateBase);
