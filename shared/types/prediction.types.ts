export type PredictionType = 'next_ball' | 'over_runs' | 'match_winner';
export type PredictionStatus = 'pending' | 'won' | 'lost';

export interface PredictionRecord {
  id: string;
  matchId: string;
  userId: string;
  username: string;
  type: PredictionType;
  selection: string;
  targetOver?: number;
  stakePoints: number;
  rewardPoints: number;
  status: PredictionStatus;
  resolvedOutcome?: string;
  createdAt: string;
  resolvedAt?: string;
}
