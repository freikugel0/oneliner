import { z } from "zod";

export const createGenerationSchema = z.object({
  prompt: z.string().min(1, "Prompt is required"),
  style: z
    .enum([
      "neutral",
      "minimal",
      "poetic",
      "stoic",
      "playful",
      "gratitude",
      "analytical",
    ])
    .default("neutral"),
});

export type CreateGenerationInput = z.infer<typeof createGenerationSchema>;
