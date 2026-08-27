import { useMutationState, useQuery } from '@tanstack/react-query';
import { useMemo } from 'react';

import { listBookings, type CreateBookingInput } from '../api/consultationsApi';
import type { Booking } from '../domain/types';

/**
 * Merges server-confirmed bookings with mutations still queued offline
 * (read directly from TanStack Query's mutation cache — no shadow Zustand
 * store duplicating this state).
 */
export function useUpcomingBookings() {
  const bookingsQuery = useQuery({
    queryKey: ['bookings'],
    queryFn: listBookings,
  });

  const pendingMutations = useMutationState<Booking>({
    filters: { mutationKey: ['bookings', 'create'], status: 'pending' },
    select: (mutation) => {
      const input = mutation.state.variables as CreateBookingInput;
      return {
        id: `pending-${mutation.state.submittedAt}`,
        doctorId: input.doctorId,
        slotId: input.slotId,
        patientName: input.patientName,
        status: 'pending_sync',
        createdAt: new Date(mutation.state.submittedAt).toISOString(),
      };
    },
  });

  const upcoming = useMemo(() => {
    const confirmed = (bookingsQuery.data ?? []).filter((b) => b.status === 'confirmed');
    return [...pendingMutations, ...confirmed].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );
  }, [bookingsQuery.data, pendingMutations]);

  return { ...bookingsQuery, upcoming };
}
