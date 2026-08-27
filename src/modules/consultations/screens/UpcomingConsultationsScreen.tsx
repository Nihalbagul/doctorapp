import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { View } from 'react-native';

import { useTheme } from '@/shared/theme/ThemeProvider';
import { Badge, Button, Card, EmptyState, ErrorState, ListItem, Skeleton } from '@/shared/ui';

import { useCancelBookingMutation } from '../hooks/useCancelBookingMutation';
import { useDoctorDetailsQuery } from '../hooks/useDoctorDetailsQuery';
import { useSlotsQuery } from '../hooks/useSlotsQuery';
import { useUpcomingBookings } from '../hooks/useUpcomingBookings';
import type { Booking } from '../domain/types';
import { formatSlotDay, formatSlotTime } from '@/shared/utils/formatDate';

function UpcomingBookingRow({ booking }: { booking: Booking }) {
  const doctorQuery = useDoctorDetailsQuery(booking.doctorId);
  const slotsQuery = useSlotsQuery(booking.doctorId);
  const cancelMutation = useCancelBookingMutation();

  const slot = slotsQuery.data?.find((s) => s.id === booking.slotId);
  const isPending = booking.status === 'pending_sync';

  return (
    <ListItem
      title={doctorQuery.data?.name ?? 'Loading doctor...'}
      subtitle={slot ? `${formatSlotDay(slot.startTime)} · ${formatSlotTime(slot.startTime)}` : undefined}
      trailing={
        isPending ? (
          <Badge label="Pending sync" tone="warning" />
        ) : (
          <View style={{ width: 90 }}>
            <Button label="Cancel" variant="danger" onPress={() => cancelMutation.mutate(booking.id)} />
          </View>
        )
      }
    />
  );
}

export function UpcomingConsultationsScreen() {
  const { palette, spacing } = useTheme();
  const insets = useSafeAreaInsets();
  const { upcoming, isLoading, isError, error, refetch } = useUpcomingBookings();

  return (
    <View style={{ flex: 1, backgroundColor: palette.background, paddingTop: insets.top }}>
      {isLoading ? (
        <View style={{ padding: spacing.lg, gap: spacing.md }}>
          <Skeleton height={64} />
          <Skeleton height={64} />
        </View>
      ) : isError ? (
        <ErrorState error={error} onRetry={refetch} />
      ) : upcoming.length === 0 ? (
        <EmptyState title="No upcoming consultations" message="Book a consultation to see it here." />
      ) : (
        <Card style={{ margin: spacing.lg, padding: 0 }}>
          {upcoming.map((booking) => (
            <UpcomingBookingRow key={booking.id} booking={booking} />
          ))}
        </Card>
      )}
    </View>
  );
}
