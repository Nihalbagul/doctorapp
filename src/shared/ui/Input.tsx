import { memo } from 'react';
import { StyleSheet, TextInput, View, type TextInputProps } from 'react-native';

import { useTheme } from '@/shared/theme/ThemeProvider';

interface InputProps extends TextInputProps {
  accessibilityLabel: string;
}

function InputBase({ accessibilityLabel, style, ...rest }: InputProps) {
  const { palette, spacing, radius, typography } = useTheme();

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: palette.surface,
          borderColor: palette.border,
          borderRadius: radius.md,
          paddingHorizontal: spacing.md,
        },
      ]}
    >
      <TextInput
        accessibilityLabel={accessibilityLabel}
        placeholderTextColor={palette.textMuted}
        style={[typography.body, { color: palette.text, flex: 1, paddingVertical: spacing.sm }, style]}
        {...rest}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { borderWidth: StyleSheet.hairlineWidth, minHeight: 44, justifyContent: 'center' },
});

export const Input = memo(InputBase);
