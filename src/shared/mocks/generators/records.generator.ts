import type { Attachment, HealthRecord, HealthRecordType } from '@/modules/health-records/domain/types';

import { createSeededRandom, chance, intBetween, pick, pickMany } from './seededRandom';
import {
  ALLERGENS, FIRST_NAMES, LAB_TESTS, LAST_NAMES, MEDICATIONS, SPECIALTIES, TAGS, VACCINES,
} from './wordLists';

const RECORD_TYPES: HealthRecordType[] = ['lab_report', 'prescription', 'consultation', 'vaccination', 'allergy'];

const DAY_MS = 24 * 60 * 60 * 1000;

function randomPastDate(rand: () => number, maxDaysAgo: number): string {
  const daysAgo = Math.floor(rand() * maxDaysAgo);
  return new Date(Date.now() - daysAgo * DAY_MS).toISOString();
}

function generateAttachments(rand: () => number, seedPrefix: string): Attachment[] {
  const count = intBetween(rand, 0, 2);
  const attachments: Attachment[] = [];
  for (let i = 0; i < count; i++) {
    const isPdf = chance(rand, 0.4);
    attachments.push({
      id: `${seedPrefix}-att-${i}`,
      fileName: isPdf ? `report-${seedPrefix}-${i}.pdf` : `scan-${seedPrefix}-${i}.jpg`,
      kind: isPdf ? 'pdf' : 'image',
      sizeKb: intBetween(rand, 80, 4200),
      uri: `mock://attachments/${seedPrefix}-${i}`,
    });
  }
  return attachments;
}

export function generateHealthRecords(count: number, seed = 3, patientId = 'patient-self'): HealthRecord[] {
  const rand = createSeededRandom(seed);
  const records: HealthRecord[] = [];

  for (let i = 0; i < count; i++) {
    const type = pick(rand, RECORD_TYPES);
    const date = randomPastDate(rand, 365 * 3);
    const tags = pickMany(rand, TAGS, intBetween(rand, 0, 3));
    const attachments = generateAttachments(rand, `${i}`);
    const base = { id: `rec-${i}`, patientId, date, tags, attachments };

    switch (type) {
      case 'lab_report': {
        const testName = pick(rand, LAB_TESTS);
        records.push({
          ...base,
          type,
          title: testName,
          testName,
          isAbnormal: chance(rand, 0.15),
          resultSummary: chance(rand, 0.15) ? 'Result outside normal reference range.' : 'Result within normal range.',
        });
        break;
      }
      case 'prescription': {
        const doctorName = `Dr. ${pick(rand, FIRST_NAMES)} ${pick(rand, LAST_NAMES)}`;
        records.push({
          ...base,
          type,
          title: `Prescription from ${doctorName}`,
          prescribingDoctor: doctorName,
          medications: pickMany(rand, MEDICATIONS, intBetween(rand, 1, 3)),
          durationDays: intBetween(rand, 3, 30),
        });
        break;
      }
      case 'consultation': {
        const doctorName = `Dr. ${pick(rand, FIRST_NAMES)} ${pick(rand, LAST_NAMES)}`;
        const specialty = pick(rand, SPECIALTIES);
        records.push({
          ...base,
          type,
          title: `Consultation with ${doctorName}`,
          doctorName,
          specialty,
          notes: `Follow-up consultation regarding ${specialty.toLowerCase()}.`,
        });
        break;
      }
      case 'vaccination': {
        const vaccineName = pick(rand, VACCINES);
        const hasNextDose = chance(rand, 0.4);
        records.push({
          ...base,
          type,
          title: `${vaccineName} Vaccination`,
          vaccineName,
          doseNumber: intBetween(rand, 1, 3),
          nextDueDate: hasNextDose ? new Date(Date.now() + intBetween(rand, 30, 365) * DAY_MS).toISOString() : null,
        });
        break;
      }
      case 'allergy': {
        const allergen = pick(rand, ALLERGENS);
        const severities = ['mild', 'moderate', 'severe'] as const;
        records.push({
          ...base,
          type,
          title: `${allergen} Allergy`,
          allergen,
          severity: pick(rand, severities),
          reaction: 'Skin irritation and mild respiratory discomfort.',
        });
        break;
      }
    }
  }

  return records;
}
