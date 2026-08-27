import { monthYearKey, formatMonthYear } from '@/shared/utils/formatDate';

import type { HealthRecord } from './types';

export interface TimelineHeaderRow {
  kind: 'header';
  key: string;
  label: string;
}

export interface TimelineRecordRow {
  kind: 'record';
  key: string;
  record: HealthRecord;
}

export type TimelineRow = TimelineHeaderRow | TimelineRecordRow;

/**
 * Sorts records descending by date and groups them into month/year sections,
 * flattened into a single array suitable for FlashList with getItemType
 * distinguishing header vs. record recycling pools.
 */
export function groupRecordsByMonth(records: HealthRecord[]): TimelineRow[] {
  if (records.length === 0) return [];

  const sorted = [...records].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const rows: TimelineRow[] = [];
  let currentKey: string | null = null;

  for (const record of sorted) {
    const key = monthYearKey(record.date);
    if (key !== currentKey) {
      rows.push({ kind: 'header', key: `header-${key}`, label: formatMonthYear(record.date) });
      currentKey = key;
    }
    rows.push({ kind: 'record', key: `record-${record.id}`, record });
  }

  return rows;
}
