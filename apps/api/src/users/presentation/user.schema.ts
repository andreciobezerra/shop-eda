import { baseSchema } from "@shared/schemas";
import { z } from "zod";

export const userSchema = baseSchema.extend({
  name: z.string().trim().min(1),
  email: z.email(),
  birthdate: z.coerce.date(),
  idDocument: z.string().trim().min(1),
});

export const createUserSchema = userSchema.omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const updateUserSchema = createUserSchema.partial();
