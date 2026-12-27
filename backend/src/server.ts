import http from 'node:http';
import { createApp } from './app.js';
import { env } from './config/env.js';
import { logger } from './config/logger.js';
import { connectDatabase, disconnectDatabase } from './config/database.js';
import { connectRedis, disconnectRedis } from './config/redis.js';
import { seedInitialMatches } from './simulator/seedMatches.js';
import { closeSocketServer, initializeSocketServer } from './sockets/socketServer.js';
import { startSimulationTickerJob, stopSimulationTickerJob } from './jobs/simulationTicker.job.js';
import { startLeaderboardSyncJob, stopLeaderboardSyncJob } from './jobs/leaderboardSync.job.js';

async function bootstrap(): Promise<void> {
  await connectDatabase();
  await connectRedis();
  await seedInitialMatches();

  const app = createApp();
  const httpServer = http.createServer(app);
  initializeSocketServer(httpServer);

  startSimulationTickerJob();
  startLeaderboardSyncJob();

  httpServer.listen(env.PORT, () => {
    logger.info(`CrickPulse backend listening on http://localhost:${env.PORT}`, {
      storageMode: env.STORAGE_MODE,
      environment: env.NODE_ENV,
    });
  });

  const shutdown = async (signal: string): Promise<void> => {
    logger.info(`Received ${signal}; shutting down gracefully`);
    stopSimulationTickerJob();
    stopLeaderboardSyncJob();
    closeSocketServer();
    httpServer.close(async () => {
      await disconnectRedis();
      await disconnectDatabase();
      process.exit(0);
    });
  };

  process.on('SIGINT', () => void shutdown('SIGINT'));
  process.on('SIGTERM', () => void shutdown('SIGTERM'));
}

bootstrap().catch((error) => {
  logger.error('Fatal startup error', {
    error: error instanceof Error ? error.message : String(error),
  });
  process.exit(1);
});
