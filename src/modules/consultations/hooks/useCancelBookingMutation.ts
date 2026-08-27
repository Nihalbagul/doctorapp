import { useMutation, useQueryClient } from '@tanstack/react-query';

import { showToast } from '@/shared/store/toast.store';

import { cancelBooking } from '../api/consultationsApi';

export function useCancelBookingMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ['bookings', 'cancel'],
    mutationFn: (bookingId: string) => cancelBooking(bookingId),
    networkMode: 'offlineFirst',
    onSuccess: (booking) => {
      queryClient.invalidateQueries({ queryKey: ['slots', booking.doctorId] });
      queryClient.invalidateQueries({ queryKey: ['bookings'] });
      showToast('Booking cancelled', 'info');
    },
  });
}
