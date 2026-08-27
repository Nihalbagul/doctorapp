import { useLocalSearchParams, useRouter } from 'expo-router';

import { BookingConfirmScreen } from '@/modules/consultations/screens/BookingConfirmScreen';

export default function BookingConfirmRoute() {
  const { doctorId, slotId } = useLocalSearchParams<{ doctorId: string; slotId: string }>();
  const router = useRouter();

  return (
    <BookingConfirmScreen
      doctorId={doctorId}
      slotId={slotId}
      onDone={() => router.replace('/(tabs)/consultations/upcoming')}
    />
  );
}
