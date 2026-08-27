export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  city: string;
  languages: string[];
  yearsExperience: number;
  rating: number; // 0-5
  reviewCount: number;
  consultationFee: number;
  avatarSeed: string;
  bio: string;
}

export type SlotStatus = 'available' | 'booked';

export interface Slot {
  id: string;
  doctorId: string;
  startTime: string; // ISO
  endTime: string; // ISO
  status: SlotStatus;
}

export type BookingStatus = 'pending_sync' | 'confirmed' | 'cancelled' | 'failed';

export interface Booking {
  id: string;
  doctorId: string;
  slotId: string;
  patientName: string;
  status: BookingStatus;
  createdAt: string; // ISO
  failureReason?: string;
}

export interface DoctorFilters {
  search: string;
  specialties: string[];
  city: string | null;
  minRating: number | null;
}

export const DEFAULT_DOCTOR_FILTERS: DoctorFilters = {
  search: '',
  specialties: [],
  city: null,
  minRating: null,
};
