import { useLocalSearchParams } from 'expo-router';

import { RecordDetailsScreen } from '@/modules/health-records/screens/RecordDetailsScreen';

export default function RecordDetailsRoute() {
  const { recordId } = useLocalSearchParams<{ recordId: string }>();
  return <RecordDetailsScreen recordId={recordId} />;
}
