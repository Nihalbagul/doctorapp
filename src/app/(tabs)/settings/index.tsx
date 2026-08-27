import { ScrollView, Switch, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { DEFAULT_FEATURE_FLAGS, useFeatureFlagsStore } from '@/shared/store/featureFlags.store';
import { useLocaleStore, type SupportedLocale } from '@/shared/store/locale.store';
import { useThemeStore } from '@/shared/store/theme.store';
import { useTheme } from '@/shared/theme/ThemeProvider';
import type { ThemeMode } from '@/shared/theme/tokens';
import { Card, Tag } from '@/shared/ui';

const THEME_OPTIONS: ThemeMode[] = ['system', 'light', 'dark'];
const LOCALE_OPTIONS: Array<{ value: SupportedLocale; label: string }> = [
  { value: 'en', label: 'English' },
  { value: 'hi', label: 'हिन्दी' },
];

export default function SettingsScreen() {
  const { palette, spacing, typography } = useTheme();
  const insets = useSafeAreaInsets();

  const mode = useThemeStore((s) => s.mode);
  const setMode = useThemeStore((s) => s.setMode);

  const locale = useLocaleStore((s) => s.locale);
  const setLocale = useLocaleStore((s) => s.setLocale);

  const flags = useFeatureFlagsStore((s) => s.flags);
  const setFlag = useFeatureFlagsStore((s) => s.setFlag);

  return (
    <ScrollView
      style={{ backgroundColor: palette.background, paddingTop: insets.top }}
      contentContainerStyle={{ padding: spacing.lg, gap: spacing.lg }}
    >
      <Card>
        <Text style={[typography.subtitle, { marginBottom: spacing.sm }]}>Theme</Text>
        <View style={{ flexDirection: 'row', gap: 8 }}>
          {THEME_OPTIONS.map((option) => (
            <Tag key={option} label={option} selected={mode === option} onPress={() => setMode(option)} />
          ))}
        </View>
      </Card>

      <Card>
        <Text style={[typography.subtitle, { marginBottom: spacing.sm }]}>Language</Text>
        <View style={{ flexDirection: 'row', gap: 8 }}>
          {LOCALE_OPTIONS.map((option) => (
            <Tag key={option.value} label={option.label} selected={locale === option.value} onPress={() => setLocale(option.value)} />
          ))}
        </View>
      </Card>

      <Card>
        <Text style={[typography.subtitle, { marginBottom: spacing.sm }]}>Feature Flags</Text>
        {(Object.keys(DEFAULT_FEATURE_FLAGS) as Array<keyof typeof DEFAULT_FEATURE_FLAGS>).map((key) => (
          <View key={key} style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: spacing.xs }}>
            <Text style={typography.body}>{key}</Text>
            <Switch value={flags[key]} onValueChange={(value) => setFlag(key, value)} />
          </View>
        ))}
      </Card>
    </ScrollView>
  );
}
