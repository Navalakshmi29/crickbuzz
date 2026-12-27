import type { Request, Response } from 'express';
import type { HealthStatus } from '@crickpulse/shared';
import { env, hasGeminiKey } from '../config/env.js';
import { isMongoConnected } from '../config/database.js';
import { isRedisConnected } from '../config/redis.js';
import { sendSuccess } from '../utils/apiResponse.js';

export const healthController = {
  getHealth(_req: Request, res: Response): void {
    const mongoConnected = isMongoConnected();
    const status: HealthStatus = {
      status: env.STORAGE_MODE === 'mongo' && !mongoConnected ? 'degraded' : 'ok',
      uptimeSeconds: Math.floor(process.uptime()),
      storageMode: env.STORAGE_MODE,
      mongoConnected,
      redisConnected: isRedisConnected(),
      geminiConfigured: hasGeminiKey,
      timestamp: new Date().toISOString(),
    };
    sendSuccess(res, status);
  },
};
