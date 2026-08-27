import { onlineManager, useMutation, useQueryClient } from '@tanstack/react-query';

import { showToast } from '@/shared/store/toast.store';

import { createBooking, type CreateBookingInput } from '../api/consultationsApi';

export function useCreateBookingMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ['bookings', 'create'],
    mutationFn: (input: CreateBookingInput) => createBooking(input),
    networkMode: 'offlineFirst',
    onMutate: () => {
      if (!onlineManager.isOnline()) {
        showToast("You're offline — booking will sync automatically", 'info');
      }
    },
    onSuccess: (booking, variables) => {
      queryClient.invalidateQueries({ queryKey: ['slots', variables.doctorId] });
      queryClient.invalidateQueries({ queryKey: ['bookings'] });
      if (booking.status === 'confirmed') {
        showToast('Booking confirmed', 'success');
      } else if (booking.status === 'failed') {
        showToast(describeFailure(booking.failureReason), 'error');
      }
    },
  });
}

function describeFailure(reason?: string): string {
  switch (reason) {
    case 'EXPIRED':
      return 'This slot has expired.';
    case 'ALREADY_BOOKED':
      return 'This slot was just booked by someone else.';
    case 'OVERLAPS_EXISTING':
      return 'You already have a consultation at this time.';
    default:
      return 'Booking could not be completed.';
  }
}
