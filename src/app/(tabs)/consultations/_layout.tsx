import { Stack } from 'expo-router';

import { ErrorBoundary } from '@/shared/errors/ErrorBoundary';

export default function ConsultationsLayout() {
  return (
    <ErrorBoundary scope="consultations">
      <Stack screenOptions={{ headerShown: true }}>
        <Stack.Screen name="index" options={{ title: 'Find a Doctor' }} />
        <Stack.Screen name="doctor/[doctorId]" options={{ title: 'Doctor' }} />
        <Stack.Screen name="booking/[doctorId]/[slotId]" options={{ title: 'Confirm Booking' }} />
        <Stack.Screen name="upcoming" options={{ title: 'Upcoming Consultations' }} />
      </Stack>
    </ErrorBoundary>
  );
}
