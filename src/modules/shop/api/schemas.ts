import { z } from 'zod';

export const productSchema = z.object({
  id: z.string(),
  name: z.string(),
  category: z.string(),
  price: z.number(),
  rating: z.number(),
  reviewCount: z.number(),
  inStock: z.boolean(),
  description: z.string(),
  imageSeed: z.string(),
});

export const productPageSchema = z.object({
  items: z.array(productSchema),
  nextOffset: z.number().nullable(),
  total: z.number(),
});

export const productDetailsSchema = productSchema;
