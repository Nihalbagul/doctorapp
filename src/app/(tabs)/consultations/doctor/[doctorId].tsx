import { useLocalSearchParams, useRouter } from 'expo-router';

import { DoctorDetailsScreen } from '@/modules/consultations/screens/DoctorDetailsScreen';

export default function DoctorDetailsRoute() {
  const { doctorId } = useLocalSearchParams<{ doctorId: string }>();
  const router = useRouter();

  return (
    <DoctorDetailsScreen
      doctorId={doctorId}
      onBook={(doctorIdArg, slotId) =>
        router.push({ pathname: '/consultations/booking/[doctorId]/[slotId]', params: { doctorId: doctorIdArg, slotId } })
      }
    />
  );
}
