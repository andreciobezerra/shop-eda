import { baseSchema } from "@shared/schemas";
import { z } from "zod";

export const productSchema = baseSchema.extend({
  name: z.string().trim().min(1),
  description: z.string().trim().nullable(),
  sku: z.string().trim().min(1),
  price: z
    .string()
    .trim()
    .regex(/^\d+(\.\d{1,2})?$/, "Invalid price format"),
  stock: z.number().int().min(0),
});

export const createProductSchema = productSchema.omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const updateProductSchema = createProductSchema.partial();
