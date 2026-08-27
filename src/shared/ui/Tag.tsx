import { memo } from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';

import { useTheme } from '@/shared/theme/ThemeProvider';

interface TagProps {
  label: string;
  selected?: boolean;
  onPress?: () => void;
}

function TagBase({ label, selected = false, onPress }: TagProps) {
  const { palette, spacing, radius, typography } = useTheme();

  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      accessibilityRole={onPress ? 'button' : undefined}
      accessibilityState={onPress ? { selected } : undefined}
      style={[
        styles.base,
        {
          backgroundColor: selected ? palette.primary : palette.surfaceAlt,
          borderRadius: radius.pill,
          paddingHorizontal: spacing.md,
          paddingVertical: spacing.xs,
        },
      ]}
    >
      <Text style={[typography.caption, { color: selected ? palette.primaryText : palette.text }]}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: { alignSelf: 'flex-start' },
});

export const Tag = memo(TagBase);
