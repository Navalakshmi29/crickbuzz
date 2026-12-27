import { z } from 'zod';
import { MAX_ASSISTANT_QUESTION_LENGTH } from '../constants/cricket.constants.js';

export const askAssistantSchema = z.object({
  question: z
    .string()
    .trim()
    .min(3, 'Please enter a cricket question (at least 3 characters)')
    .max(
      MAX_ASSISTANT_QUESTION_LENGTH,
      `Question cannot exceed ${MAX_ASSISTANT_QUESTION_LENGTH} characters`,
    ),
  matchId: z.string().trim().min(1).optional(),
});

export type AskAssistantInput = z.infer<typeof askAssistantSchema>;
