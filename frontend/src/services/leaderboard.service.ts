import type { LeaderboardEntry } from '@crickpulse/shared';
import { apiClient } from './apiClient.ts';

export const leaderboardService = {
  getTop: (limit = 20): Promise<LeaderboardEntry[]> =>
    apiClient.get<LeaderboardEntry[]>(`/leaderboard?limit=${limit}`),
};
