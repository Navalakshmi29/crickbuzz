import type {
  BallEvent,
  MatchDetailResponse,
  MatchFormat,
  MatchStatus,
  MatchSummary,
  PredictionRecord,
} from '@crickpulse/shared';
import { CACHE_TTL_SECONDS } from '../constants/auth.constants.js';
import { AppError } from '../errors/AppError.js';
import { commentaryRepository } from '../repositories/commentary.repository.js';
import { matchRepository } from '../repositories/match.repository.js';
import { simulateNextDelivery } from '../simulator/match.simulator.js';
import { cacheService } from './cache.service.js';
import { predictionService } from './prediction.service.js';

export interface MatchBroadcastHooks {
  onMatchUpdate?: (match: MatchSummary, ballEvent: BallEvent) => void;
  onPredictionsResolved?: (matchId: string, resolved: PredictionRecord[]) => void;
}

const MATCH_CACHE_STATUSES = ['all', 'upcoming', 'live', 'innings_break', 'completed'] as const;
const MATCH_CACHE_FORMATS = ['all', 'T20', 'ODI', 'TEST'] as const;

async function invalidateMatchListCache(): Promise<void> {
  const deletions: Array<Promise<void>> = [];
  for (const status of MATCH_CACHE_STATUSES) {
    for (const format of MATCH_CACHE_FORMATS) {
      deletions.push(cacheService.del(`matches:${status}:${format}`));
    }
  }
  await Promise.all(deletions);
}

let broadcastHooks: MatchBroadcastHooks = {};

export function registerMatchBroadcastHooks(hooks: MatchBroadcastHooks): void {
  broadcastHooks = hooks;
}

export const matchService = {
  async listMatches(filters?: {
    status?: MatchStatus;
    format?: MatchFormat;
  }): Promise<MatchSummary[]> {
    const cacheKey = `matches:${filters?.status ?? 'all'}:${filters?.format ?? 'all'}`;
    const cached = await cacheService.get<MatchSummary[]>(cacheKey);
    if (cached) {
      return cached;
    }

    const matches = await matchRepository.list(filters);
    await cacheService.set(cacheKey, matches, CACHE_TTL_SECONDS.MATCH_LIST);
    return matches;
  },

  async getMatchDetail(matchId: string, commentaryLimit = 30): Promise<MatchDetailResponse> {
    const match = await matchRepository.findById(matchId);
    if (!match) {
      throw AppError.notFound('Match not found');
    }
    const commentary = await commentaryRepository.listByMatch(matchId, commentaryLimit);
    return { match, commentary };
  },

  async getCommentary(matchId: string, limit = 30, innings?: number): Promise<BallEvent[]> {
    const match = await matchRepository.findById(matchId);
    if (!match) {
      throw AppError.notFound('Match not found');
    }
    return commentaryRepository.listByMatch(matchId, limit, innings);
  },

  async simulateDeliveries(
    matchId: string,
    count = 1,
  ): Promise<{
    match: MatchSummary;
    events: BallEvent[];
    resolvedPredictions: PredictionRecord[];
  }> {
    let current = await matchRepository.findById(matchId);
    if (!current) {
      throw AppError.notFound('Match not found');
    }
    if (current.status === 'upcoming') {
      throw AppError.badRequest('Cannot simulate deliveries for an upcoming match');
    }
    if (current.status === 'completed') {
      throw AppError.badRequest('This match has already completed');
    }

    const events: BallEvent[] = [];
    const resolvedPredictions: PredictionRecord[] = [];

    for (let i = 0; i < count; i += 1) {
      const step = simulateNextDelivery(current);
      if (!step) {
        break;
      }

      current = await matchRepository.save(step.updatedMatch);
      const savedBall = await commentaryRepository.create({
        ...step.ballEvent,
        matchId: current.id,
      });
      events.push(savedBall);

      const resolved = await predictionService.resolveAfterBall(
        current,
        savedBall,
        step.overCompleted &&
          step.completedOverNumber !== undefined &&
          step.completedOverRuns !== undefined
          ? { overNumber: step.completedOverNumber, runs: step.completedOverRuns }
          : undefined,
        step.matchCompleted,
      );
      resolvedPredictions.push(...resolved);

      broadcastHooks.onMatchUpdate?.(current, savedBall);
      if (resolved.length > 0) {
        broadcastHooks.onPredictionsResolved?.(current.id, resolved);
      }

      if (step.matchCompleted) {
        break;
      }
    }

    await invalidateMatchListCache();

    return { match: current, events, resolvedPredictions };
  },
};
