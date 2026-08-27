import { memo, useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useTheme } from '@/shared/theme/ThemeProvider';
import { formatSlotDay, formatSlotTime } from '@/shared/utils/formatDate';

import { isSlotExpired } from '../domain/bookingRules';
import type { Slot } from '../domain/types';

interface SlotGridProps {
  slots: Slot[];
  selectedSlotId: string | null;
  onSelect: (slotId: string) => void;
}

function SlotGridBase({ slots, selectedSlotId, onSelect }: SlotGridProps) {
  const { palette, spacing, radius, typography } = useTheme();

  const groups = useMemo(() => {
    const byDay = new Map<string, Slot[]>();
    for (const slot of slots) {
      const dayLabel = formatSlotDay(slot.startTime);
      const existing = byDay.get(dayLabel) ?? [];
      existing.push(slot);
      byDay.set(dayLabel, existing);
    }
    return Array.from(byDay.entries());
  }, [slots]);

  return (
    <View>
      {groups.map(([dayLabel, daySlots]) => (
        <View key={dayLabel} style={{ marginBottom: spacing.lg }}>
          <Text style={[typography.subtitle, { color: palette.text, marginBottom: spacing.sm }]}>{dayLabel}</Text>
          <View style={styles.grid}>
            {daySlots.map((slot) => {
              const expired = isSlotExpired(slot);
              const disabled = expired || slot.status === 'booked';
              const selected = slot.id === selectedSlotId;
              return (
                <Pressable
                  key={slot.id}
                  disabled={disabled}
                  onPress={() => onSelect(slot.id)}
                  accessibilityRole="button"
                  accessibilityState={{ disabled, selected }}
                  accessibilityLabel={`${formatSlotTime(slot.startTime)}${disabled ? ', unavailable' : ''}`}
                  style={[
                    styles.slot,
                    {
                      borderRadius: radius.sm,
                      paddingVertical: spacing.sm,
                      paddingHorizontal: spacing.md,
                      backgroundColor: selected ? palette.primary : palette.surfaceAlt,
                      opacity: disabled ? 0.4 : 1,
                    },
                  ]}
                >
                  <Text style={[typography.caption, { color: selected ? palette.primaryText : palette.text }]}>
                    {formatSlotTime(slot.startTime)}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  slot: { minWidth: 72, alignItems: 'center' },
});

export const SlotGrid = memo(SlotGridBase);
