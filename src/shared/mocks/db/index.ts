import type { Booking, Doctor, Slot } from '@/modules/consultations/domain/types';
import type { HealthRecord } from '@/modules/health-records/domain/types';
import type { Product } from '@/modules/shop/domain/types';

import { logger } from '@/shared/logging/logger';

import { generateDoctors } from '../generators/doctors.generator';
import { generateHealthRecords } from '../generators/records.generator';
import { generateProducts } from '../generators/products.generator';
import { generateSlotsForDoctor } from '../generators/slots.generator';

const log = logger.child('mockDb');

const DOCTOR_COUNT = 5000;
const PRODUCT_COUNT = 20000;
const RECORD_COUNT = 10000;

let doctors: Doctor[] | null = null;
let products: Product[] | null = null;
let healthRecords: HealthRecord[] | null = null;
const slotsByDoctor = new Map<string, Slot[]>();
let bookings: Booking[] = [];

function timed<T>(label: string, fn: () => T): T {
  const start = Date.now();
  const result = fn();
  log.info(`generated ${label} in ${Date.now() - start}ms`);
  return result;
}

const NIHAL_BAGUL: Doctor = {
  id: 'doc-nihal-bagul',
  name: 'Dr. Nihal Bagul',
  specialty: 'Ayurvedic General Medicine',
  city: 'Pune',
  languages: ['English', 'Hindi', 'Marathi'],
  yearsExperience: 12,
  rating: 5,
  reviewCount: 1842,
  consultationFee: 799,
  avatarSeed: 'nihal-bagul-0',
  bio: 'Nihal Bagul specializes in ayurvedic general medicine with 12 years of practice, based in Pune.',
};

export function getDoctorsDB(): Doctor[] {
  if (!doctors) {
    doctors = [NIHAL_BAGUL, ...timed(`${DOCTOR_COUNT} doctors`, () => generateDoctors(DOCTOR_COUNT))];
  }
  return doctors;
}

export function getProductsDB(): Product[] {
  if (!products) products = timed(`${PRODUCT_COUNT} products`, () => generateProducts(PRODUCT_COUNT));
  return products;
}

export function getHealthRecordsDB(): HealthRecord[] {
  if (!healthRecords) {
    healthRecords = timed(`${RECORD_COUNT} health records`, () => generateHealthRecords(RECORD_COUNT));
  }
  return healthRecords;
}

export function getSlotsForDoctorDB(doctorId: string): Slot[] {
  let slots = slotsByDoctor.get(doctorId);
  if (!slots) {
    slots = generateSlotsForDoctor(doctorId);
    slotsByDoctor.set(doctorId, slots);
  }
  return slots;
}

export function getSlotByIdDB(slotId: string, doctorId: string): Slot | undefined {
  return getSlotsForDoctorDB(doctorId).find((s) => s.id === slotId);
}

export function setSlotStatusDB(slotId: string, doctorId: string, status: Slot['status']): void {
  const slots = getSlotsForDoctorDB(doctorId);
  const slot = slots.find((s) => s.id === slotId);
  if (slot) slot.status = status;
}

export function getBookingsDB(): Booking[] {
  return bookings;
}

export function addBookingDB(booking: Booking): void {
  bookings = [...bookings, booking];
}

export function updateBookingDB(id: string, patch: Partial<Booking>): Booking | undefined {
  let updated: Booking | undefined;
  bookings = bookings.map((b) => {
    if (b.id !== id) return b;
    updated = { ...b, ...patch };
    return updated;
  });
  return updated;
}
