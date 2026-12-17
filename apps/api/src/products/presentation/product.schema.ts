import { z } from "zod";

export const productSchema = z.object({
  id: z.number().int(),
  name: z.string().trim().min(1),
  description: z.string().trim().nullable(),
  sku: z.string().trim().min(1),
  price: z
    .string()
    .trim()
    .regex(/^\d+(\.\d{1,2})?$/, "Invalid price format"),
  stock: z.number().int().min(0),
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date(),
});

export const createProductSchema = productSchema.omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const updateProductSchema = createProductSchema.partial();
