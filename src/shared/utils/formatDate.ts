import { format, isToday, isTomorrow } from 'date-fns';

export function formatSlotTime(iso: string): string {
  return format(new Date(iso), 'h:mm a');
}

export function formatSlotDay(iso: string): string {
  const date = new Date(iso);
  if (isToday(date)) return 'Today';
  if (isTomorrow(date)) return 'Tomorrow';
  return format(date, 'EEE, MMM d');
}

export function formatMonthYear(iso: string): string {
  return format(new Date(iso), 'MMMM yyyy');
}

export function formatRecordDate(iso: string): string {
  return format(new Date(iso), 'MMM d, yyyy');
}

export function monthYearKey(iso: string): string {
  return format(new Date(iso), 'yyyy-MM');
}
