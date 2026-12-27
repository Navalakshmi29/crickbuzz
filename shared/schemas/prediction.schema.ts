import { z } from 'zod';

export const createPredictionSchema = z.object({
  matchId: z.string().trim().min(1, 'Match ID is required'),
  type: z.enum(['next_ball', 'over_runs', 'match_winner']),
  selection: z.string().trim().min(1, 'Selection is required').max(32),
  targetOver: z.number().int().min(1).max(90).optional(),
  stakePoints: z
    .number()
    .int('Stake must be a whole number')
    .min(10, 'Minimum stake is 10 points')
    .max(500, 'Maximum stake is 500 points'),
});

export type CreatePredictionInput = z.infer<typeof createPredictionSchema>;
