import { z } from 'zod';

export const matchListQuerySchema = z.object({
  status: z.enum(['upcoming', 'live', 'innings_break', 'completed']).optional(),
  format: z.enum(['T20', 'ODI', 'TEST']).optional(),
});

export const matchIdParamSchema = z.object({
  matchId: z.string().trim().min(1, 'Match ID is required'),
});

export const commentaryQuerySchema = z.object({
  limit: z.coerce.number().int().min(1).max(100).default(30),
  innings: z.coerce.number().int().min(1).max(2).optional(),
});

export const simulateBallBodySchema = z.object({
  count: z.number().int().min(1).max(12).default(1),
});

export type MatchListQuery = z.infer<typeof matchListQuerySchema>;
export type CommentaryQuery = z.infer<typeof commentaryQuerySchema>;
export type SimulateBallBody = z.infer<typeof simulateBallBodySchema>;
