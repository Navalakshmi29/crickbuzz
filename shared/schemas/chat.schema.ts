import { z } from 'zod';
import { MAX_CHAT_MESSAGE_LENGTH } from '../constants/cricket.constants.js';

export const sendChatMessageSchema = z.object({
  matchId: z.string().trim().min(1, 'Match ID is required'),
  message: z
    .string()
    .trim()
    .min(1, 'Message cannot be empty')
    .max(MAX_CHAT_MESSAGE_LENGTH, `Message cannot exceed ${MAX_CHAT_MESSAGE_LENGTH} characters`),
});

export const chatQuerySchema = z.object({
  limit: z.coerce.number().int().min(1).max(100).default(50),
});

export type SendChatMessageInput = z.infer<typeof sendChatMessageSchema>;
