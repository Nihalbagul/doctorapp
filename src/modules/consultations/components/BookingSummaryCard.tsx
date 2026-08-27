import { memo } from 'react';
import { Text, View } from 'react-native';

import { Card } from '@/shared/ui';
import { useTheme } from '@/shared/theme/ThemeProvider';
import { formatSlotDay, formatSlotTime } from '@/shared/utils/formatDate';

import type { Doctor, Slot } from '../domain/types';

interface BookingSummaryCardProps {
  doctor: Doctor;
  slot: Slot;
}

function BookingSummaryCardBase({ doctor, slot }: BookingSummaryCardProps) {
  const { palette, spacing, typography } = useTheme();

  return (
    <Card>
      <Text style={[typography.subtitle, { color: palette.text }]}>{doctor.name}</Text>
      <Text style={[typography.caption, { color: palette.textMuted, marginTop: 2 }]}>{doctor.specialty}</Text>
      <View style={{ marginTop: spacing.md }}>
        <Text style={[typography.body, { color: palette.text }]}>
          {formatSlotDay(slot.startTime)} · {formatSlotTime(slot.startTime)} – {formatSlotTime(slot.endTime)}
        </Text>
      </View>
      <View style={{ marginTop: spacing.sm }}>
        <Text style={[typography.body, { color: palette.textMuted }]}>Fee: ₹{doctor.consultationFee}</Text>
      </View>
    </Card>
  );
}

export const BookingSummaryCard = memo(BookingSummaryCardBase);
