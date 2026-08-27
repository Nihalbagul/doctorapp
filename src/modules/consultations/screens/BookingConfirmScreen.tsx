import { useEffect, useState } from 'react';
import { Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useTheme } from '@/shared/theme/ThemeProvider';
import { Button, ErrorState, Input, Skeleton } from '@/shared/ui';

import { BookingSummaryCard } from '../components/BookingSummaryCard';
import { useDoctorDetailsQuery } from '../hooks/useDoctorDetailsQuery';
import { useSlotsQuery } from '../hooks/useSlotsQuery';
import { useBookingFlow } from '../hooks/useBookingFlow';

interface BookingConfirmScreenProps {
  doctorId: string;
  slotId: string;
  onDone: () => void;
}

const CONFLICT_MESSAGES: Record<string, string> = {
  EXPIRED: 'This slot has expired. Please pick another time.',
  ALREADY_BOOKED: 'This slot was just booked by someone else.',
  OVERLAPS_EXISTING: 'You already have a consultation booked at this time.',
};

export function BookingConfirmScreen({ doctorId, slotId, onDone }: BookingConfirmScreenProps) {
  const { palette, spacing, typography } = useTheme();
  const insets = useSafeAreaInsets();
  const [patientName, setPatientName] = useState('');

  const doctorQuery = useDoctorDetailsQuery(doctorId);
  const slotsQuery = useSlotsQuery(doctorId);
  const flow = useBookingFlow(doctorId, patientName);

  useEffect(() => {
    flow.selectSlot(slotId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slotId]);

  useEffect(() => {
    if (flow.state.step === 'confirmed') onDone();
  }, [flow.state.step, onDone]);

  if (doctorQuery.isLoading || slotsQuery.isLoading) {
    return (
      <View style={{ padding: spacing.lg, paddingTop: insets.top + spacing.lg }}>
        <Skeleton height={140} />
      </View>
    );
  }

  if (doctorQuery.isError || slotsQuery.isError || !doctorQuery.data) {
    return <ErrorState error={doctorQuery.error ?? slotsQuery.error} onRetry={() => { doctorQuery.refetch(); slotsQuery.refetch(); }} />;
  }

  const slot = slotsQuery.data?.find((s) => s.id === slotId);
  if (!slot) return <ErrorState error={new Error('Slot no longer exists')} />;

  const isSubmitting = flow.state.step === 'submitting';

  return (
    <View style={{ flex: 1, backgroundColor: palette.background, padding: spacing.lg, paddingTop: insets.top + spacing.lg, gap: spacing.lg }}>
      <BookingSummaryCard doctor={doctorQuery.data} slot={slot} />

      <View>
        <Text style={[typography.label, { color: palette.textMuted, marginBottom: spacing.xs }]}>Patient Name</Text>
        <Input accessibilityLabel="Patient name" placeholder="Enter patient name" value={patientName} onChangeText={setPatientName} />
      </View>

      {flow.state.step === 'conflict' ? (
        <Text style={[typography.body, { color: palette.danger }]}>
          {CONFLICT_MESSAGES[flow.state.reason] ?? 'This slot is no longer available.'}
        </Text>
      ) : null}

      {flow.state.step === 'failed' ? (
        <Text style={[typography.body, { color: palette.danger }]}>Something went wrong. Please try again.</Text>
      ) : null}

      <Button
        label="Confirm Booking"
        loading={isSubmitting}
        disabled={!patientName.trim() || isSubmitting}
        onPress={flow.confirm}
      />
    </View>
  );
}
