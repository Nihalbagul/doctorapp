import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Text, View } from 'react-native';

import { refreshSession } from '@/shared/api/session';
import { useSessionExpiredStore } from '@/shared/store/session.store';
import { useTheme } from '@/shared/theme/ThemeProvider';
import { Button } from '@/shared/ui';

export default function SessionExpiredScreen() {
  const { t } = useTranslation();
  const { palette, spacing, typography } = useTheme();
  const router = useRouter();
  const clear = useSessionExpiredStore((s) => s.clear);

  return (
    <View style={{ flex: 1, backgroundColor: palette.background, alignItems: 'center', justifyContent: 'center', padding: spacing.xl, gap: spacing.md }}>
      <Text style={[typography.title, { color: palette.text, textAlign: 'center' }]}>{t('errors.sessionExpired')}</Text>
      <Text style={[typography.body, { color: palette.textMuted, textAlign: 'center' }]}>{t('errors.sessionExpiredBody')}</Text>
      <Button
        label={t('errors.reSignIn')}
        onPress={async () => {
          await refreshSession();
          clear();
          router.back();
        }}
      />
    </View>
  );
}
