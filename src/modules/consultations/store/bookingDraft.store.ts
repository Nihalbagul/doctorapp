import { create } from 'zustand';

interface BookingDraftState {
  doctorId: string | null;
  slotId: string | null;
  patientName: string;
  setDoctor: (doctorId: string) => void;
  setSlot: (slotId: string) => void;
  setPatientName: (name: string) => void;
  reset: () => void;
}

/** Ephemeral, in-progress booking selection — not persisted, cleared once submitted. */
export const useBookingDraftStore = create<BookingDraftState>((set) => ({
  doctorId: null,
  slotId: null,
  patientName: '',
  setDoctor: (doctorId) => set({ doctorId, slotId: null }),
  setSlot: (slotId) => set({ slotId }),
  setPatientName: (patientName) => set({ patientName }),
  reset: () => set({ doctorId: null, slotId: null, patientName: '' }),
}));
