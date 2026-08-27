import { request } from '@/shared/api/fakeNetworkClient';
import { getHealthRecordsDB } from '@/shared/mocks/db';

import type { HealthRecord, HealthRecordFilters } from '../domain/types';
import { healthRecordPageSchema, healthRecordSchema } from './schemas';

const HEALTH_RECORDS_PAGE_SIZE = 30;

export interface HealthRecordPage {
  items: HealthRecord[];
  nextOffset: number | null;
  total: number;
}

function filterRecords(records: HealthRecord[], filters: HealthRecordFilters): HealthRecord[] {
  const search = filters.search.trim().toLowerCase();
  const filtered = records.filter((record) => {
    if (search) {
      const haystack = `${record.title} ${record.tags.join(' ')}`.toLowerCase();
      if (!haystack.includes(search)) return false;
    }
    if (filters.types.length > 0 && !filters.types.includes(record.type)) return false;
    if (filters.tags.length > 0 && !filters.tags.some((tag) => record.tags.includes(tag))) return false;
    return true;
  });
  // Sorted newest-first before pagination so pages append chronologically —
  // otherwise groupRecordsByMonth would re-shuffle already-rendered sections
  // as later pages of an arbitrarily-ordered dataset load in.
  return filtered.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function listHealthRecordsPage(filters: HealthRecordFilters, offset: number): Promise<HealthRecordPage> {
  return request({
    key: 'healthRecords.list',
    schema: healthRecordPageSchema,
    run: () => {
      const filtered = filterRecords(getHealthRecordsDB(), filters);
      const items = filtered.slice(offset, offset + HEALTH_RECORDS_PAGE_SIZE);
      const nextOffset = offset + HEALTH_RECORDS_PAGE_SIZE < filtered.length ? offset + HEALTH_RECORDS_PAGE_SIZE : null;
      return { items, nextOffset, total: filtered.length };
    },
  });
}

export function getHealthRecordDetails(recordId: string): Promise<HealthRecord> {
  return request({
    key: 'healthRecords.details',
    schema: healthRecordSchema,
    run: () => {
      const record = getHealthRecordsDB().find((r) => r.id === recordId);
      if (!record) throw new Error(`Health record ${recordId} not found`);
      return record;
    },
  });
}
