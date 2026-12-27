import type {
  BallEvent,
  MatchDetailResponse,
  MatchFormat,
  MatchStatus,
  MatchSummary,
  PredictionRecord,
} from '@crickpulse/shared';
import { apiClient } from './apiClient.ts';

export const matchService = {
  list(filters?: { status?: MatchStatus; format?: MatchFormat }): Promise<MatchSummary[]> {
    const params = new URLSearchParams();
    if (filters?.status) params.set('status', filters.status);
    if (filters?.format) params.set('format', filters.format);
    const query = params.toString();
    return apiClient.get<MatchSummary[]>(`/matches${query ? `?${query}` : ''}`);
  },

  getDetail: (matchId: string): Promise<MatchDetailResponse> =>
    apiClient.get<MatchDetailResponse>(`/matches/${matchId}`),

  getCommentary: (matchId: string, limit = 30): Promise<BallEvent[]> =>
    apiClient.get<BallEvent[]>(`/matches/${matchId}/commentary?limit=${limit}`),

  simulate: (
    matchId: string,
    count = 1,
  ): Promise<{
    match: MatchSummary;
    events: BallEvent[];
    resolvedPredictions: PredictionRecord[];
  }> => apiClient.post(`/matches/${matchId}/simulate`, { count }),
};
