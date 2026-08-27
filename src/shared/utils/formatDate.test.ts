import { formatMonthYear, formatRecordDate, formatSlotDay, formatSlotTime, monthYearKey } from './formatDate';

const DAY_MS = 24 * 60 * 60 * 1000;

describe('formatSlotTime', () => {
  it('formats a time as h:mm AM/PM', () => {
    expect(formatSlotTime('2024-06-15T09:30:00.000Z')).toMatch(/^\d{1,2}:\d{2} (AM|PM)$/);
  });
});

describe('formatSlotDay', () => {
  it('labels a slot starting today as "Today"', () => {
    const now = new Date();
    now.setHours(12, 0, 0, 0);
    expect(formatSlotDay(now.toISOString())).toBe('Today');
  });

  it('labels a slot starting tomorrow as "Tomorrow"', () => {
    const tomorrow = new Date(Date.now() + DAY_MS);
    tomorrow.setHours(12, 0, 0, 0);
    expect(formatSlotDay(tomorrow.toISOString())).toBe('Tomorrow');
  });

  it('labels any other day with a weekday/month/day format', () => {
    const nextWeek = new Date(Date.now() + 8 * DAY_MS);
    nextWeek.setHours(12, 0, 0, 0);
    expect(formatSlotDay(nextWeek.toISOString())).toMatch(/^[A-Z][a-z]{2}, [A-Z][a-z]{2} \d{1,2}$/);
  });
});

describe('formatMonthYear', () => {
  it('formats a date as full month + year', () => {
    expect(formatMonthYear('2024-03-15T12:00:00.000Z')).toBe('March 2024');
  });
});

describe('formatRecordDate', () => {
  it('formats a date as abbreviated month, day, year', () => {
    expect(formatRecordDate('2024-03-05T12:00:00.000Z')).toBe('Mar 5, 2024');
  });
});

describe('monthYearKey', () => {
  it('produces a sortable yyyy-MM key', () => {
    expect(monthYearKey('2024-03-15T12:00:00.000Z')).toBe('2024-03');
  });

  it('produces distinct keys across a year boundary', () => {
    expect(monthYearKey('2023-12-31T12:00:00.000Z')).not.toBe(monthYearKey('2024-01-01T12:00:00.000Z'));
  });
});
