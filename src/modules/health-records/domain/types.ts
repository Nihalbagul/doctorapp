export type HealthRecordType = 'lab_report' | 'prescription' | 'consultation' | 'vaccination' | 'allergy';

interface BaseRecord {
  id: string;
  patientId: string;
  date: string; // ISO
  title: string;
  tags: string[];
  attachments: Attachment[];
}

export interface Attachment {
  id: string;
  fileName: string;
  kind: 'image' | 'pdf';
  sizeKb: number;
  uri: string;
}

export interface LabReportRecord extends BaseRecord {
  type: 'lab_report';
  testName: string;
  resultSummary: string;
  isAbnormal: boolean;
}

export interface PrescriptionRecord extends BaseRecord {
  type: 'prescription';
  prescribingDoctor: string;
  medications: string[];
  durationDays: number;
}

export interface ConsultationRecord extends BaseRecord {
  type: 'consultation';
  doctorName: string;
  specialty: string;
  notes: string;
}

export interface VaccinationRecord extends BaseRecord {
  type: 'vaccination';
  vaccineName: string;
  doseNumber: number;
  nextDueDate: string | null;
}

export interface AllergyRecord extends BaseRecord {
  type: 'allergy';
  allergen: string;
  severity: 'mild' | 'moderate' | 'severe';
  reaction: string;
}

export type HealthRecord =
  | LabReportRecord
  | PrescriptionRecord
  | ConsultationRecord
  | VaccinationRecord
  | AllergyRecord;

export interface HealthRecordFilters {
  search: string;
  types: HealthRecordType[];
  tags: string[];
}

export const DEFAULT_RECORD_FILTERS: HealthRecordFilters = {
  search: '',
  types: [],
  tags: [],
};
