import { useRouter } from 'expo-router';

import { TimelineScreen } from '@/modules/health-records/screens/TimelineScreen';

export default function HealthRecordsIndexRoute() {
  const router = useRouter();
  return (
    <TimelineScreen
      onSelectRecord={(recordId) => router.push({ pathname: '/health-records/record/[recordId]', params: { recordId } })}
    />
  );
}
