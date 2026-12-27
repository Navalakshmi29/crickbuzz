import mongoose from 'mongoose';
import { env } from './env.js';
import { logger } from './logger.js';

let mongoConnected = false;

export async function connectDatabase(): Promise<boolean> {
  if (env.STORAGE_MODE !== 'mongo') {
    logger.info('Running in memory storage mode (MongoDB connection skipped)');
    mongoConnected = false;
    return false;
  }

  try {
    mongoose.set('strictQuery', true);
    await mongoose.connect(env.MONGODB_URI, {
      serverSelectionTimeoutMS: 5000,
    });
    mongoConnected = true;
    logger.info('Connected to MongoDB');
    return true;
  } catch (error) {
    mongoConnected = false;
    logger.error('Failed to connect to MongoDB', {
      error: error instanceof Error ? error.message : String(error),
    });
    throw error;
  }
}

export async function disconnectDatabase(): Promise<void> {
  if (!mongoConnected) {
    return;
  }
  await mongoose.disconnect();
  mongoConnected = false;
  logger.info('Disconnected from MongoDB');
}

export function isMongoConnected(): boolean {
  return mongoConnected && mongoose.connection.readyState === 1;
}
