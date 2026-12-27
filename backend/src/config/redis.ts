import { Redis } from 'ioredis';
import { env } from './env.js';
import { logger } from './logger.js';

let redisClient: Redis | null = null;
let redisConnected = false;

export async function connectRedis(): Promise<Redis | null> {
  if (!env.REDIS_URL || env.NODE_ENV === 'test') {
    return null;
  }

  try {
    const client = new Redis(env.REDIS_URL, {
      maxRetriesPerRequest: 1,
      lazyConnect: true,
      retryStrategy: () => null,
    });

    client.on('error', (error: Error) => {
      redisConnected = false;
      logger.warn('Redis unavailable, falling back to in-memory cache', { error: error.message });
    });

    client.on('ready', () => {
      redisConnected = true;
      logger.info('Connected to Redis');
    });

    await client.connect();
    redisClient = client;
    return client;
  } catch (error) {
    redisConnected = false;
    logger.warn('Could not establish Redis connection; continuing without Redis', {
      error: error instanceof Error ? error.message : String(error),
    });
    return null;
  }
}

export async function disconnectRedis(): Promise<void> {
  if (!redisClient) {
    return;
  }
  await redisClient.quit();
  redisClient = null;
  redisConnected = false;
}

export function getRedisClient(): Redis | null {
  return redisConnected ? redisClient : null;
}

export function isRedisConnected(): boolean {
  return redisConnected;
}
