import { z } from "zod";

export const userSchema = z.object({
  id: z.number().int(),
  name: z.string().trim().min(1),
  email: z.email(),
  birthdate: z.coerce.date(),
  idDocument: z.string().trim().min(1),
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date(),
});

export const createUserSchema = userSchema.omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const updateUserSchema = createUserSchema.partial();
