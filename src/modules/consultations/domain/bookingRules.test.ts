import { assertSlotBookable, findOverlappingBooking, isSlotExpired } from './bookingRules';
import type { Booking, Slot } from './types';

function makeSlot(overrides: Partial<Slot> = {}): Slot {
  return {
    id: 'slot-1',
    doctorId: 'doc-1',
    startTime: '2099-01-01T09:00:00.000Z',
    endTime: '2099-01-01T10:00:00.000Z',
    status: 'available',
    ...overrides,
  };
}

function makeBooking(overrides: Partial<Booking> = {}): Booking {
  return {
    id: 'booking-1',
    doctorId: 'doc-1',
    slotId: 'slot-1',
    patientName: 'Test Patient',
    status: 'confirmed',
    createdAt: '2098-01-01T00:00:00.000Z',
    ...overrides,
  };
}

describe('isSlotExpired', () => {
  it('is false for a slot starting in the future', () => {
    const slot = makeSlot({ startTime: '2099-01-01T09:00:00.000Z' });
    expect(isSlotExpired(slot, new Date('2098-01-01').getTime())).toBe(false);
  });

  it('is true once the start time has passed', () => {
    const slot = makeSlot({ startTime: '2020-01-01T09:00:00.000Z' });
    expect(isSlotExpired(slot, Date.now())).toBe(true);
  });

  it('treats the exact start time as expired (slot is no longer bookable at start)', () => {
    const startTime = '2050-06-01T09:00:00.000Z';
    const slot = makeSlot({ startTime });
    expect(isSlotExpired(slot, new Date(startTime).getTime())).toBe(true);
  });
});

describe('findOverlappingBooking', () => {
  it('finds a booking for the exact same slot id', () => {
    const slot = makeSlot();
    const booking = makeBooking({ slotId: slot.id });
    const slotsById = new Map([[slot.id, slot]]);
    expect(findOverlappingBooking(slot, [booking], slotsById)).toBe(booking);
  });

  it('finds a booking for a different doctor whose slot time overlaps', () => {
    const candidate = makeSlot({ id: 'slot-2', doctorId: 'doc-2', startTime: '2099-01-01T09:30:00.000Z', endTime: '2099-01-01T10:30:00.000Z' });
    const existingSlot = makeSlot({ id: 'slot-1', doctorId: 'doc-1' });
    const booking = makeBooking({ slotId: existingSlot.id, doctorId: existingSlot.doctorId });
    const slotsById = new Map([[existingSlot.id, existingSlot]]);
    expect(findOverlappingBooking(candidate, [booking], slotsById)).toBe(booking);
  });

  it('ignores non-overlapping slots', () => {
    const candidate = makeSlot({ id: 'slot-2', startTime: '2099-01-01T11:00:00.000Z', endTime: '2099-01-01T12:00:00.000Z' });
    const existingSlot = makeSlot({ id: 'slot-1' });
    const booking = makeBooking({ slotId: existingSlot.id });
    const slotsById = new Map([[existingSlot.id, existingSlot]]);
    expect(findOverlappingBooking(candidate, [booking], slotsById)).toBeUndefined();
  });

  it('ignores cancelled and failed bookings', () => {
    const slot = makeSlot();
    const cancelled = makeBooking({ slotId: slot.id, status: 'cancelled' });
    const failed = makeBooking({ id: 'booking-2', slotId: slot.id, status: 'failed' });
    const slotsById = new Map([[slot.id, slot]]);
    expect(findOverlappingBooking(slot, [cancelled, failed], slotsById)).toBeUndefined();
  });
});

describe('assertSlotBookable', () => {
  it('rejects an expired slot', () => {
    const slot = makeSlot({ startTime: '2020-01-01T09:00:00.000Z', endTime: '2020-01-01T10:00:00.000Z' });
    const result = assertSlotBookable(slot, [], new Map());
    expect(result).toEqual({ ok: false, error: 'EXPIRED' });
  });

  it('rejects a slot already marked booked', () => {
    const slot = makeSlot({ status: 'booked' });
    const result = assertSlotBookable(slot, [], new Map());
    expect(result).toEqual({ ok: false, error: 'ALREADY_BOOKED' });
  });

  it('rejects when the patient already has an overlapping booking', () => {
    const slot = makeSlot();
    const booking = makeBooking({ slotId: slot.id });
    const slotsById = new Map([[slot.id, slot]]);
    const result = assertSlotBookable(slot, [booking], slotsById);
    expect(result).toEqual({ ok: false, error: 'OVERLAPS_EXISTING' });
  });

  it('accepts a valid, available, non-conflicting future slot', () => {
    const slot = makeSlot();
    const result = assertSlotBookable(slot, [], new Map());
    expect(result).toEqual({ ok: true, value: true });
  });
});
