import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useTheme } from '@/shared/theme/ThemeProvider';
import { useToastStore, type Toast } from '@/shared/store/toast.store';

const AUTO_DISMISS_MS = 3000;

function ToastRow({ toast }: { toast: Toast }) {
  const { palette, spacing, radius, typography } = useTheme();
  const dismiss = useToastStore((s) => s.dismiss);

  useEffect(() => {
    const timer = setTimeout(() => dismiss(toast.id), AUTO_DISMISS_MS);
    return () => clearTimeout(timer);
  }, [toast.id, dismiss]);

  const backgroundColor =
    toast.variant === 'error' ? palette.danger : toast.variant === 'success' ? palette.success : palette.text;

  return (
    <View
      style={[styles.toast, { backgroundColor, borderRadius: radius.md, padding: spacing.md }]}
      accessibilityLiveRegion="polite"
    >
      <Text style={[typography.body, { color: palette.surface }]}>{toast.message}</Text>
    </View>
  );
}

export function ToastHost() {
  const toasts = useToastStore((s) => s.toasts);
  const insets = useSafeAreaInsets();

  if (toasts.length === 0) return null;

  return (
    <View pointerEvents="box-none" style={[styles.container, { top: insets.top + 8 }]}>
      {toasts.map((toast) => (
        <ToastRow key={toast.id} toast={toast} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { position: 'absolute', left: 16, right: 16, gap: 8, zIndex: 1000 },
  toast: {},
});
