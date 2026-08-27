import { memo } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Badge, ListItem } from '@/shared/ui';
import { useTheme } from '@/shared/theme/ThemeProvider';

import type { Doctor } from '../domain/types';

interface DoctorListItemProps {
  doctor: Doctor;
  onPress: (doctorId: string) => void;
}

function DoctorListItemBase({ doctor, onPress }: DoctorListItemProps) {
  const { palette, typography, spacing } = useTheme();

  return (
    <ListItem
      title={doctor.name}
      subtitle={`${doctor.specialty} · ${doctor.city}`}
      accessibilityLabel={`${doctor.name}, ${doctor.specialty}, rated ${doctor.rating} stars`}
      onPress={() => onPress(doctor.id)}
      trailing={
        <View style={styles.trailing}>
          <Text style={[typography.subtitle, { color: palette.text }]}>★ {doctor.rating.toFixed(1)}</Text>
          <Badge label={`₹${doctor.consultationFee}`} />
        </View>
      }
      leading={
        <View style={[styles.avatar, { backgroundColor: palette.surfaceAlt, marginRight: spacing.sm }]}>
          <Text style={typography.subtitle}>{doctor.name.charAt(4)}</Text>
        </View>
      }
    />
  );
}

const styles = StyleSheet.create({
  avatar: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  trailing: { alignItems: 'flex-end', gap: 4 },
});

export const DoctorListItem = memo(DoctorListItemBase);
