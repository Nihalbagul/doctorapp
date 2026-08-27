import { Tabs } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Text, type ColorValue } from 'react-native';

import { useTheme } from '@/shared/theme/ThemeProvider';

function TabGlyph({ glyph, color }: { glyph: string; color: ColorValue }) {
  return <Text style={{ fontSize: 20, color }}>{glyph}</Text>;
}

export default function TabsLayout() {
  const { t } = useTranslation();
  const { palette } = useTheme();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: palette.primary,
        tabBarInactiveTintColor: palette.textMuted,
        tabBarStyle: { backgroundColor: palette.surface, borderTopColor: palette.border },
      }}
    >
      <Tabs.Screen
        name="consultations"
        options={{ title: t('tabs.consultations'), tabBarIcon: ({ color }) => <TabGlyph glyph="🩺" color={color} /> }}
      />
      <Tabs.Screen
        name="shop"
        options={{ title: t('tabs.shop'), tabBarIcon: ({ color }) => <TabGlyph glyph="🛒" color={color} /> }}
      />
      <Tabs.Screen
        name="health-records"
        options={{ title: t('tabs.healthRecords'), tabBarIcon: ({ color }) => <TabGlyph glyph="📋" color={color} /> }}
      />
      <Tabs.Screen
        name="settings"
        options={{ title: t('tabs.settings'), tabBarIcon: ({ color }) => <TabGlyph glyph="⚙️" color={color} /> }}
      />
    </Tabs>
  );
}
