import { request } from '@/shared/api/fakeNetworkClient';
import {
  addBookingDB, getBookingsDB, getDoctorsDB, getSlotByIdDB, getSlotsForDoctorDB, setSlotStatusDB,
  updateBookingDB,
} from '@/shared/mocks/db';

import { assertSlotBookable } from '../domain/bookingRules';
import type { Booking, Doctor, DoctorFilters, Slot } from '../domain/types';
import { bookingListSchema, bookingSchema, doctorPageSchema, doctorSchema, slotListSchema } from './schemas';

const DOCTORS_PAGE_SIZE = 30;

export interface DoctorPage {
  items: Doctor[];
  nextOffset: number | null;
  total: number;
}

function filterDoctors(doctors: Doctor[], filters: DoctorFilters): Doctor[] {
  const search = filters.search.trim().toLowerCase();
  return doctors.filter((doctor) => {
    if (search) {
      const haystack = `${doctor.name} ${doctor.specialty} ${doctor.city}`.toLowerCase();
      if (!haystack.includes(search)) return false;
    }
    if (filters.specialties.length > 0 && !filters.specialties.includes(doctor.specialty)) return false;
    if (filters.city && doctor.city !== filters.city) return false;
    if (filters.minRating != null && doctor.rating < filters.minRating) return false;
    return true;
  });
}

export function listDoctorsPage(filters: DoctorFilters, offset: number): Promise<DoctorPage> {
  return request({
    key: 'doctors.list',
    schema: doctorPageSchema,
    run: () => {
      const filtered = filterDoctors(getDoctorsDB(), filters);
      const items = filtered.slice(offset, offset + DOCTORS_PAGE_SIZE);
      const nextOffset = offset + DOCTORS_PAGE_SIZE < filtered.length ? offset + DOCTORS_PAGE_SIZE : null;
      return { items, nextOffset, total: filtered.length };
    },
  });
}

export function getDoctorDetails(doctorId: string): Promise<Doctor> {
  return request({
    key: 'doctors.details',
    schema: doctorSchema,
    run: () => {
      const doctor = getDoctorsDB().find((d) => d.id === doctorId);
      if (!doctor) throw new Error(`Doctor ${doctorId} not found`);
      return doctor;
    },
  });
}

export function listSlots(doctorId: string): Promise<Slot[]> {
  return request({
    key: 'slots.list',
    schema: slotListSchema,
    run: () => getSlotsForDoctorDB(doctorId),
  });
}

export function listBookings(): Promise<Booking[]> {
  return request({
    key: 'bookings.list',
    schema: bookingListSchema,
    run: () => getBookingsDB(),
  });
}

export interface CreateBookingInput {
  doctorId: string;
  slotId: string;
  patientName: string;
}

export function createBooking(input: CreateBookingInput): Promise<Booking> {
  return request({
    key: 'bookings.create',
    schema: bookingSchema,
    skipCorruption: true,
    run: () => {
      const slot = getSlotByIdDB(input.slotId, input.doctorId);
      if (!slot) throw new Error(`Slot ${input.slotId} not found`);

      const slotsById = new Map(getSlotsForDoctorDB(input.doctorId).map((s) => [s.id, s]));
      const existingBookings = getBookingsDB();
      const validation = assertSlotBookable(slot, existingBookings, slotsById);

      if (!validation.ok) {
        const booking: Booking = {
          id: `booking-${Date.now()}`,
          doctorId: input.doctorId,
          slotId: input.slotId,
          patientName: input.patientName,
          status: 'failed',
          createdAt: new Date().toISOString(),
          failureReason: validation.error,
        };
        addBookingDB(booking);
        return booking;
      }

      setSlotStatusDB(input.slotId, input.doctorId, 'booked');
      const booking: Booking = {
        id: `booking-${Date.now()}`,
        doctorId: input.doctorId,
        slotId: input.slotId,
        patientName: input.patientName,
        status: 'confirmed',
        createdAt: new Date().toISOString(),
      };
      addBookingDB(booking);
      return booking;
    },
  });
}

export function cancelBooking(bookingId: string): Promise<Booking> {
  return request({
    key: 'bookings.cancel',
    schema: bookingSchema,
    skipCorruption: true,
    run: () => {
      const bookings = getBookingsDB();
      const booking = bookings.find((b) => b.id === bookingId);
      if (!booking) throw new Error(`Booking ${bookingId} not found`);
      if (booking.status === 'confirmed') {
        setSlotStatusDB(booking.slotId, booking.doctorId, 'available');
      }
      const updated = updateBookingDB(bookingId, { status: 'cancelled' });
      if (!updated) throw new Error(`Failed to cancel booking ${bookingId}`);
      return updated;
    },
  });
}
