// jest-native matchers (toBeVisible, toHaveTextContent, ...) ship built into
// @testing-library/react-native v12+, no separate extend-expect import needed.

jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);

// Reduce noise from RN's LogBox/Animated warnings during tests.
jest.spyOn(console, 'warn').mockImplementation(() => {});
