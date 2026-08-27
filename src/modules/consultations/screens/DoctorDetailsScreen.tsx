import { ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useTheme } from '@/shared/theme/ThemeProvider';
import { Button, Card, ErrorState, Skeleton } from '@/shared/ui';

import { SlotGrid } from '../components/SlotGrid';
import { useBookingDraftStore } from '../store/bookingDraft.store';
import { useDoctorDetailsQuery } from '../hooks/useDoctorDetailsQuery';
import { useSlotsQuery } from '../hooks/useSlotsQuery';

interface DoctorDetailsScreenProps {
  doctorId: string;
  onBook: (doctorId: string, slotId: string) => void;
}

export function DoctorDetailsScreen({ doctorId, onBook }: DoctorDetailsScreenProps) {
  const { palette, spacing, typography } = useTheme();
  const insets = useSafeAreaInsets();

  const doctorQuery = useDoctorDetailsQuery(doctorId);
  const slotsQuery = useSlotsQuery(doctorId);
  const setSlot = useBookingDraftStore((s) => s.setSlot);
  const selectedSlotId = useBookingDraftStore((s) => s.slotId);

  if (doctorQuery.isLoading) {
    return (
      <View style={{ padding: spacing.lg, gap: spacing.md, paddingTop: insets.top + spacing.lg }}>
        <Skeleton height={28} width="60%" />
        <Skeleton height={18} width="40%" />
        <Skeleton height={120} />
      </View>
    );
  }

  if (doctorQuery.isError || !doctorQuery.data) {
    return <ErrorState error={doctorQuery.error} onRetry={doctorQuery.refetch} />;
  }

  const doctor = doctorQuery.data;

  return (
    <View style={{ flex: 1, backgroundColor: palette.background }}>
      <ScrollView style={{ paddingTop: insets.top }} contentContainerStyle={{ padding: spacing.lg, gap: spacing.lg }}>
        <View>
          <Text style={[typography.title, { color: palette.text }]}>{doctor.name}</Text>
          <Text style={[typography.body, { color: palette.textMuted, marginTop: 4 }]}>
            {doctor.specialty} · {doctor.city}
          </Text>
          <Text style={[typography.body, { color: palette.text, marginTop: 8 }]}>★ {doctor.rating.toFixed(1)} ({doctor.reviewCount} reviews)</Text>
        </View>

        <Card>
          <Text style={[typography.body, { color: palette.text }]}>{doctor.bio}</Text>
        </Card>

        <View>
          <Text style={[typography.subtitle, { color: palette.text, marginBottom: spacing.sm }]}>Available Slots</Text>
          {slotsQuery.isLoading ? (
            <Skeleton height={200} />
          ) : slotsQuery.isError ? (
            <ErrorState error={slotsQuery.error} onRetry={slotsQuery.refetch} />
          ) : (
            <SlotGrid slots={slotsQuery.data ?? []} selectedSlotId={selectedSlotId} onSelect={setSlot} />
          )}
        </View>
      </ScrollView>

      {/* Fixed footer (not a scroll-to-reveal item) so the primary CTA is always reachable regardless of how many slot days render above it. */}
      <View
        style={{
          padding: spacing.lg,
          paddingBottom: Math.max(insets.bottom, spacing.lg),
          borderTopWidth: 1,
          borderTopColor: palette.border,
          backgroundColor: palette.background,
        }}
      >
        <Button
          label="Book Now"
          disabled={!selectedSlotId}
          onPress={() => selectedSlotId && onBook(doctorId, selectedSlotId)}
        />
      </View>
    </View>
  );
}
