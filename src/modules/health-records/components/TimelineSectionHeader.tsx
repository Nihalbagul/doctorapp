import { memo } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { useTheme } from '@/shared/theme/ThemeProvider';

function TimelineSectionHeaderBase({ label }: { label: string }) {
  const { palette, spacing, typography } = useTheme();
  return (
    <View style={[styles.container, { backgroundColor: palette.background, paddingHorizontal: spacing.lg, paddingVertical: spacing.sm }]}>
      <Text style={[typography.label, { color: palette.textMuted, textTransform: 'uppercase' }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({ container: {} });

export const TimelineSectionHeader = memo(TimelineSectionHeaderBase);
