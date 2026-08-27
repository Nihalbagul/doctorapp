import { z } from 'zod';

export const doctorSchema = z.object({
  id: z.string(),
  name: z.string(),
  specialty: z.string(),
  city: z.string(),
  languages: z.array(z.string()),
  yearsExperience: z.number(),
  rating: z.number(),
  reviewCount: z.number(),
  consultationFee: z.number(),
  avatarSeed: z.string(),
  bio: z.string(),
});

export const doctorPageSchema = z.object({
  items: z.array(doctorSchema),
  nextOffset: z.number().nullable(),
  total: z.number(),
});

export const slotSchema = z.object({
  id: z.string(),
  doctorId: z.string(),
  startTime: z.string(),
  endTime: z.string(),
  status: z.enum(['available', 'booked']),
});

export const slotListSchema = z.array(slotSchema);

export const bookingSchema = z.object({
  id: z.string(),
  doctorId: z.string(),
  slotId: z.string(),
  patientName: z.string(),
  status: z.enum(['pending_sync', 'confirmed', 'cancelled', 'failed']),
  createdAt: z.string(),
  failureReason: z.string().optional(),
});

export const bookingListSchema = z.array(bookingSchema);
