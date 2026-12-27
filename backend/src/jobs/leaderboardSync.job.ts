import { logger } from '../config/logger.js';
import { leaderboardService } from '../services/leaderboard.service.js';

let timer: NodeJS.Timeout | null = null;

export function startLeaderboardSyncJob(intervalMs = 30_000): void {
  if (timer) return;
  timer = setInterval(async () => {
    try {
      await leaderboardService.refreshCache();
    } catch (error) {
      logger.warn('Leaderboard sync job failed', {
        error: error instanceof Error ? error.message : String(error),
      });
    }
  }, intervalMs);
  timer.unref();
}

export function stopLeaderboardSyncJob(): void {
  if (!timer) return;
  clearInterval(timer);
  timer = null;
}
