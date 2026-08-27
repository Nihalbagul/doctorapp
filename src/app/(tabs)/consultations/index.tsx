import { useRouter } from 'expo-router';

import { DoctorListScreen } from '@/modules/consultations/screens/DoctorListScreen';
import { useBookingDraftStore } from '@/modules/consultations/store/bookingDraft.store';

export default function ConsultationsIndexRoute() {
  const router = useRouter();
  const setDoctor = useBookingDraftStore((s) => s.setDoctor);

  return (
    <DoctorListScreen
      onSelectDoctor={(doctorId) => {
        setDoctor(doctorId);
        router.push({ pathname: '/consultations/doctor/[doctorId]', params: { doctorId } });
      }}
      onViewUpcoming={() => router.push('/consultations/upcoming')}
    />
  );
}
