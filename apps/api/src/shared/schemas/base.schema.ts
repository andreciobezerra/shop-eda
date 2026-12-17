import { z } from "zod";

/** Common fields shared by persisted resource schemas. */
export const baseSchema = z.object({
  id: z.number().int(),
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date(),
});
