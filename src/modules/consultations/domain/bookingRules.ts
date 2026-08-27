import { err, ok, type Result } from '@/shared/types/common';

import type { Booking, Slot } from './types';

export type BookingRejectionReason = 'EXPIRED' | 'ALREADY_BOOKED' | 'OVERLAPS_EXISTING';

export function isSlotExpired(slot: Slot, now = Date.now()): boolean {
  return new Date(slot.startTime).getTime() <= now;
}

function slotsOverlap(a: Slot, b: Slot): boolean {
  const aStart = new Date(a.startTime).getTime();
  const aEnd = new Date(a.endTime).getTime();
  const bStart = new Date(b.startTime).getTime();
  const bEnd = new Date(b.endTime).getTime();
  return aStart < bEnd && bStart < aEnd;
}

/**
 * Finds an existing active booking whose slot overlaps the candidate slot in
 * time — catches double-booking across different doctors, not just an
 * identical slot id.
 */
export function findOverlappingBooking(
  candidateSlot: Slot,
  existingBookings: Booking[],
  slotsById: Map<string, Slot>,
): Booking | undefined {
  return existingBookings.find((booking) => {
    if (booking.status === 'cancelled' || booking.status === 'failed') return false;
    if (booking.slotId === candidateSlot.id) return true;
    const existingSlot = slotsById.get(booking.slotId);
    if (!existingSlot) return false;
    return slotsOverlap(candidateSlot, existingSlot);
  });
}

/**
 * Pure validation used both for inline UI feedback and, crucially, as
 * defense-in-depth inside the booking mutation itself — a queued offline
 * booking is re-validated against current state when it finally executes.
 */
export function assertSlotBookable(
  slot: Slot,
  existingBookings: Booking[],
  slotsById: Map<string, Slot>,
  now = Date.now(),
): Result<true, BookingRejectionReason> {
  if (isSlotExpired(slot, now)) return err('EXPIRED');
  if (slot.status === 'booked') return err('ALREADY_BOOKED');
  const overlapping = findOverlappingBooking(slot, existingBookings, slotsById);
  if (overlapping) return err('OVERLAPS_EXISTING');
  return ok(true);
}
