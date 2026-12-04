import { z } from 'zod';

export const MAX_MESSAGE_CHARS = 1000;
export const MAX_HISTORY = 6;
export const MAX_HISTORY_CHARS = 1200;

const text = z.string().max(4000); // raw cap before trimming/cleaning; exact limits checked after cleaning

export const ChatRequest = z.strictObject({
  message: text,
  lang: z.enum(['en', 'am']),
  history: z
    .array(z.strictObject({ role: z.enum(['user', 'assistant']), text }))
    .max(MAX_HISTORY)
    .optional()
    .default([]),
});
