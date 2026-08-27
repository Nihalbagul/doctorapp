import type { HealthRecordType } from './types';

interface RecordRenderInfo {
  glyph: string;
  labelKey: string;
  tone: 'neutral' | 'success' | 'warning' | 'danger';
}

/**
 * Central map from record type to its presentation metadata — adding a 6th
 * record type later means one new entry here, not branching sprawl across
 * every screen/component that renders a record.
 */
export const RECORD_RENDER_INFO: Record<HealthRecordType, RecordRenderInfo> = {
  lab_report: { glyph: '🧪', labelKey: 'healthRecords.labReport', tone: 'neutral' },
  prescription: { glyph: '💊', labelKey: 'healthRecords.prescription', tone: 'neutral' },
  consultation: { glyph: '🩺', labelKey: 'healthRecords.consultation', tone: 'neutral' },
  vaccination: { glyph: '💉', labelKey: 'healthRecords.vaccination', tone: 'success' },
  allergy: { glyph: '⚠️', labelKey: 'healthRecords.allergy', tone: 'warning' },
};
