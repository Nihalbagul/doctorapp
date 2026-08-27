import { create } from 'zustand';

interface SessionExpiredState {
  isExpired: boolean;
  trigger: () => void;
  clear: () => void;
}

/**
 * Client-only signal (not persisted) that the global QueryCache/MutationCache
 * onError handlers flip when an AuthExpiredError surfaces from the fake
 * network layer. The root layout watches this and pushes /session-expired.
 */
export const useSessionExpiredStore = create<SessionExpiredState>((set, get) => ({
  isExpired: false,
  trigger: () => {
    if (get().isExpired) return; // fire once, even if multiple queries fail concurrently
    set({ isExpired: true });
  },
  clear: () => set({ isExpired: false }),
}));
