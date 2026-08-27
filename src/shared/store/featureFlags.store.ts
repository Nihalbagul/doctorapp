import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

export interface FeatureFlags {
  shopGridLayout: boolean;
  showDoctorReviewCount: boolean;
  enableWishlistBadgeCount: boolean;
}

export const DEFAULT_FEATURE_FLAGS: FeatureFlags = {
  shopGridLayout: false,
  showDoctorReviewCount: true,
  enableWishlistBadgeCount: true,
};

interface FeatureFlagsState {
  flags: FeatureFlags;
  setFlag: <K extends keyof FeatureFlags>(key: K, value: FeatureFlags[K]) => void;
  resetFlags: () => void;
}

export const useFeatureFlagsStore = create<FeatureFlagsState>()(
  persist(
    (set) => ({
      flags: DEFAULT_FEATURE_FLAGS,
      setFlag: (key, value) => set((state) => ({ flags: { ...state.flags, [key]: value } })),
      resetFlags: () => set({ flags: DEFAULT_FEATURE_FLAGS }),
    }),
    {
      name: 'feature-flags-store',
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
