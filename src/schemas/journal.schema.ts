import { z } from "zod";

export const getJournalsQuerySchema = z.object({
  limit: z
    .string()
    .optional()
    .transform((val) => (val ? parseInt(val, 10) : 10))
    .refine((num) => Number.isInteger(num) && num > 0 && num <= 100),
  cursor: z
    .string()
    .regex(/^\d+$/, "Cursor must be a positive integer")
    .transform((val) => parseInt(val, 10))
    .optional(),
  q: z.string().trim().max(100).optional(),
});

export type GetJournalsQuery = z.infer<typeof getJournalsQuerySchema>;

export const createJournalSchema = z.object({
  content: z
    .string()
    .min(1, "Content cannot be empty")
    .max(1000, "Content must be less than 1000 characters"),
  date: z.string().optional(),
});

export type CreateJournalInput = z.infer<typeof createJournalSchema>;

export const updateJournalSchema = z.object({
  content: z
    .string()
    .min(1, "Content cannot be empty")
    .max(1000, "Content must be less than 1000 characters")
    .optional(),
  date: z.string().optional(),
});

export type UpdateJournalInput = z.infer<typeof updateJournalSchema>;
