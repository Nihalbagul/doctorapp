import { useQuery } from '@tanstack/react-query';

import { getDoctorDetails } from '../api/consultationsApi';

export function useDoctorDetailsQuery(doctorId: string) {
  return useQuery({
    queryKey: ['doctorDetails', doctorId],
    queryFn: () => getDoctorDetails(doctorId),
    enabled: Boolean(doctorId),
  });
}
