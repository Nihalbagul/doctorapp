import { Stack } from 'expo-router';

import { ErrorBoundary } from '@/shared/errors/ErrorBoundary';

export default function HealthRecordsLayout() {
  return (
    <ErrorBoundary scope="health-records">
      <Stack screenOptions={{ headerShown: true }}>
        <Stack.Screen name="index" options={{ title: 'Health Records' }} />
        <Stack.Screen name="record/[recordId]" options={{ title: 'Record' }} />
      </Stack>
    </ErrorBoundary>
  );
}
