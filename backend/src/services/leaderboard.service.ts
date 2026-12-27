import type { LeaderboardEntry } from '@crickpulse/shared';
import { CACHE_TTL_SECONDS } from '../constants/auth.constants.js';
import { userRepository } from '../repositories/user.repository.js';
import { calculateAccuracyPercent } from '../utils/cricketMath.js';
import { cacheService } from './cache.service.js';

const LEADERBOARD_CACHE_KEY = 'leaderboard:top';

export const leaderboardService = {
  async getTopEntries(limit = 20): Promise<LeaderboardEntry[]> {
    if (limit === 20) {
      const cached = await cacheService.get<LeaderboardEntry[]>(LEADERBOARD_CACHE_KEY);
      if (cached) {
        return cached;
      }
    }

    const users = await userRepository.listLeaderboard(limit);
    const entries: LeaderboardEntry[] = users.map((user, index) => ({
      rank: index + 1,
      userId: user.id,
      username: user.username,
      points: user.points,
      predictionsTotal: user.predictionsTotal,
      predictionsCorrect: user.predictionsCorrect,
      accuracyPercent: calculateAccuracyPercent(user.predictionsCorrect, user.predictionsTotal),
      currentStreak: user.currentStreak,
      favoriteTeam: user.favoriteTeam,
    }));

    if (limit === 20) {
      await cacheService.set(LEADERBOARD_CACHE_KEY, entries, CACHE_TTL_SECONDS.LEADERBOARD);
    }

    return entries;
  },

  async refreshCache(): Promise<LeaderboardEntry[]> {
    await cacheService.del(LEADERBOARD_CACHE_KEY);
    return this.getTopEntries(20);
  },
};
