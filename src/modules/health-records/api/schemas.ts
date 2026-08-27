import { z } from 'zod';

const attachmentSchema = z.object({
  id: z.string(),
  fileName: z.string(),
  kind: z.enum(['image', 'pdf']),
  sizeKb: z.number(),
  uri: z.string(),
});

const baseFields = {
  id: z.string(),
  patientId: z.string(),
  date: z.string(),
  title: z.string(),
  tags: z.array(z.string()),
  attachments: z.array(attachmentSchema),
};

const labReportSchema = z.object({
  ...baseFields,
  type: z.literal('lab_report'),
  testName: z.string(),
  resultSummary: z.string(),
  isAbnormal: z.boolean(),
});

const prescriptionSchema = z.object({
  ...baseFields,
  type: z.literal('prescription'),
  prescribingDoctor: z.string(),
  medications: z.array(z.string()),
  durationDays: z.number(),
});

const consultationSchema = z.object({
  ...baseFields,
  type: z.literal('consultation'),
  doctorName: z.string(),
  specialty: z.string(),
  notes: z.string(),
});

const vaccinationSchema = z.object({
  ...baseFields,
  type: z.literal('vaccination'),
  vaccineName: z.string(),
  doseNumber: z.number(),
  nextDueDate: z.string().nullable(),
});

const allergySchema = z.object({
  ...baseFields,
  type: z.literal('allergy'),
  allergen: z.string(),
  severity: z.enum(['mild', 'moderate', 'severe']),
  reaction: z.string(),
});

export const healthRecordSchema = z.discriminatedUnion('type', [
  labReportSchema,
  prescriptionSchema,
  consultationSchema,
  vaccinationSchema,
  allergySchema,
]);

export const healthRecordPageSchema = z.object({
  items: z.array(healthRecordSchema),
  nextOffset: z.number().nullable(),
  total: z.number(),
});
