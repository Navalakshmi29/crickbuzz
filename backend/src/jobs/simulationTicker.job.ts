import { env } from '../config/env.js';
import { logger } from '../config/logger.js';
import { matchRepository } from '../repositories/match.repository.js';
import { matchService } from '../services/match.service.js';

let timer: NodeJS.Timeout | null = null;
let ticking = false;

export function startSimulationTickerJob(): void {
  if (!env.AUTO_SIMULATE || env.NODE_ENV === 'test' || timer) {
    return;
  }

  timer = setInterval(async () => {
    if (ticking) return;
    ticking = true;
    try {
      const liveMatches = await matchRepository.list({ status: 'live' });
      for (const match of liveMatches) {
        await matchService.simulateDeliveries(match.id, 1);
      }
    } catch (error) {
      logger.warn('Simulation ticker iteration failed', {
        error: error instanceof Error ? error.message : String(error),
      });
    } finally {
      ticking = false;
    }
  }, env.SIMULATION_INTERVAL_MS);

  timer.unref();
  logger.info('Live simulation ticker started', { intervalMs: env.SIMULATION_INTERVAL_MS });
}

export function stopSimulationTickerJob(): void {
  if (!timer) return;
  clearInterval(timer);
  timer = null;
}
