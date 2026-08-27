import { groupRecordsByMonth } from './groupRecordsByMonth';
import type { AllergyRecord } from './types';

function makeRecord(id: string, date: string): AllergyRecord {
  return {
    id,
    patientId: 'patient-1',
    date,
    title: `Record ${id}`,
    tags: [],
    attachments: [],
    type: 'allergy',
    allergen: 'Pollen',
    severity: 'mild',
    reaction: 'Sneezing',
  };
}

describe('groupRecordsByMonth', () => {
  it('returns an empty array for no records', () => {
    expect(groupRecordsByMonth([])).toEqual([]);
  });

  it('groups a single record under one header', () => {
    const rows = groupRecordsByMonth([makeRecord('1', '2024-03-15T00:00:00.000Z')]);
    expect(rows).toHaveLength(2);
    expect(rows[0].kind).toBe('header');
    expect(rows[1].kind).toBe('record');
  });

  it('sorts records descending by date', () => {
    const rows = groupRecordsByMonth([
      makeRecord('older', '2024-01-01T00:00:00.000Z'),
      makeRecord('newer', '2024-01-20T00:00:00.000Z'),
    ]);
    const recordRows = rows.filter((r) => r.kind === 'record');
    expect(recordRows.map((r) => (r as { record: { id: string } }).record.id)).toEqual(['newer', 'older']);
  });

  it('creates separate headers across a year boundary', () => {
    const rows = groupRecordsByMonth([
      makeRecord('a', '2023-12-31T00:00:00.000Z'),
      makeRecord('b', '2024-01-01T00:00:00.000Z'),
    ]);
    const headers = rows.filter((r) => r.kind === 'header');
    expect(headers).toHaveLength(2);
    expect(headers[0].label).toContain('2024');
    expect(headers[1].label).toContain('2023');
  });

  it('groups multiple records in the same month under a single header', () => {
    const rows = groupRecordsByMonth([
      makeRecord('a', '2024-05-01T00:00:00.000Z'),
      makeRecord('b', '2024-05-15T00:00:00.000Z'),
      makeRecord('c', '2024-05-28T00:00:00.000Z'),
    ]);
    const headers = rows.filter((r) => r.kind === 'header');
    expect(headers).toHaveLength(1);
    expect(rows).toHaveLength(4); // 1 header + 3 records
  });
});
