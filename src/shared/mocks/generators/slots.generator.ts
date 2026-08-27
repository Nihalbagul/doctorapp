import type { Slot } from '@/modules/consultations/domain/types';

import { createSeededRandom, chance } from './seededRandom';

const HOUR_MS = 60 * 60 * 1000;
const DAY_MS = 24 * HOUR_MS;
const SLOT_HOURS = [9, 10, 11, 14, 15, 16, 17];

function hashSeed(input: string): number {
  let h = 0;
  for (let i = 0; i < input.length; i++) {
    h = (Math.imul(31, h) + input.charCodeAt(i)) | 0;
  }
  return h >>> 0;
}

/** Generates the next `days` worth of slots for one doctor, deterministic per doctorId. */
export function generateSlotsForDoctor(doctorId: string, days = 10): Slot[] {
  const rand = createSeededRandom(hashSeed(doctorId));
  const slots: Slot[] = [];
  const now = Date.now();
  const startOfToday = now - (now % DAY_MS);

  for (let day = 0; day < days; day++) {
    for (const hour of SLOT_HOURS) {
      const startTime = startOfToday + day * DAY_MS + hour * HOUR_MS;
      if (startTime <= now) continue; // don't generate already-past slots
      const endTime = startTime + HOUR_MS;
      slots.push({
        id: `slot-${doctorId}-${startTime}`,
        doctorId,
        startTime: new Date(startTime).toISOString(),
        endTime: new Date(endTime).toISOString(),
        status: chance(rand, 0.2) ? 'booked' : 'available',
      });
    }
  }

  return slots;
}
