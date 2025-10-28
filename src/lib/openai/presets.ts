export const STYLE_KEYS = [
  "neutral",
  "minimal",
  "poetic",
  "stoic",
  "playful",
  "gratitude",
  "analytical",
] as const;

export type StyleKey = (typeof STYLE_KEYS)[number];

export type StylePreset = {
  addendum: string;
  params?: {
    temperature?: number;
    presence_penalty?: number;
    frequency_penalty?: number;
    max_tokens?: number;
  };
  fewshot?: { user: string; assistant: string }[];
};

export const STYLE_PRESETS: Record<StyleKey, StylePreset> = {
  neutral: {
    addendum: "Maintain a calm, grounded tone.",
    params: { temperature: 0.7, max_tokens: 280 },
  },
  minimal: {
    addendum: [
      "Use plain, concise sentences.",
      "Prefer concrete phrasing; avoid flowery adjectives.",
      "Avoid metaphors unless essential.",
    ].join("\n"),
    params: { temperature: 0.5, max_tokens: 260 },
  },
  poetic: {
    addendum: [
      "Allow gentle imagery and rhythm.",
      "One light metaphor is OK; keep it subtle and sincere.",
    ].join("\n"),
    params: { temperature: 0.9, presence_penalty: 0.2, max_tokens: 300 },
  },
  stoic: {
    addendum: [
      "Reflect with clarity and restraint.",
      "Focus on what is within control; avoid dramatization.",
    ].join("\n"),
    params: { temperature: 0.6, frequency_penalty: 0.2 },
  },
  playful: {
    addendum: [
      "Keep it light, friendly, and a bit witty.",
      "Use modern, casual phrasing without slang excess.",
    ].join("\n"),
    params: { temperature: 0.85 },
  },
  gratitude: {
    addendum: [
      "Gently highlight what went well today and what you're grateful for.",
      "End with one sentence of appreciation.",
    ].join("\n"),
    params: { temperature: 0.7 },
  },
  analytical: {
    addendum: [
      "Emphasize cause-effect and one practical takeaway.",
      "End with a single concise lesson learned.",
    ].join("\n"),
    params: { temperature: 0.6, frequency_penalty: 0.1 },
  },
};
