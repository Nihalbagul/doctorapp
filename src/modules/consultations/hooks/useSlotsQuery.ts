import { useQuery } from '@tanstack/react-query';

import { listSlots } from '../api/consultationsApi';

export function useSlotsQuery(doctorId: string) {
  return useQuery({
    queryKey: ['slots', doctorId],
    queryFn: () => listSlots(doctorId),
    enabled: Boolean(doctorId),
    staleTime: 30 * 1000, // slots change often (bookings), so keep this shorter than the default
  });
}
