import crypto from 'node:crypto';
import type { PredictionRecord, PredictionStatus, PredictionType } from '@crickpulse/shared';
import { isMongoConnected } from '../config/database.js';
import { PredictionModel } from '../models/Prediction.model.js';

const memoryPredictions = new Map<string, PredictionRecord>();

export const predictionRepository = {
  async create(
    data: Omit<PredictionRecord, 'id' | 'createdAt' | 'rewardPoints' | 'status'>,
  ): Promise<PredictionRecord> {
    if (isMongoConnected()) {
      const doc = await PredictionModel.create({
        ...data,
        rewardPoints: 0,
        status: 'pending',
      });
      return {
        id: String(doc._id),
        matchId: doc.matchId,
        userId: doc.userId,
        username: doc.username,
        type: doc.type,
        selection: doc.selection,
        targetOver: doc.targetOver,
        stakePoints: doc.stakePoints,
        rewardPoints: doc.rewardPoints,
        status: doc.status,
        resolvedOutcome: doc.resolvedOutcome,
        createdAt: doc.createdAt.toISOString(),
        resolvedAt: doc.resolvedAt?.toISOString(),
      };
    }

    const record: PredictionRecord = {
      ...data,
      id: crypto.randomUUID(),
      rewardPoints: 0,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };
    memoryPredictions.set(record.id, record);
    return { ...record };
  },

  async listByUser(userId: string, limit = 50): Promise<PredictionRecord[]> {
    if (isMongoConnected()) {
      const docs = await PredictionModel.find({ userId })
        .sort({ createdAt: -1 })
        .limit(limit)
        .exec();
      return docs.map((doc) => ({
        id: String(doc._id),
        matchId: doc.matchId,
        userId: doc.userId,
        username: doc.username,
        type: doc.type,
        selection: doc.selection,
        targetOver: doc.targetOver,
        stakePoints: doc.stakePoints,
        rewardPoints: doc.rewardPoints,
        status: doc.status,
        resolvedOutcome: doc.resolvedOutcome,
        createdAt: doc.createdAt.toISOString(),
        resolvedAt: doc.resolvedAt?.toISOString(),
      }));
    }

    return Array.from(memoryPredictions.values())
      .filter((p) => p.userId === userId)
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
      .slice(0, limit)
      .map((p) => ({ ...p }));
  },

  async listPendingByMatch(matchId: string, type?: PredictionType): Promise<PredictionRecord[]> {
    if (isMongoConnected()) {
      const query: Record<string, string> = { matchId, status: 'pending' };
      if (type) query.type = type;
      const docs = await PredictionModel.find(query).exec();
      return docs.map((doc) => ({
        id: String(doc._id),
        matchId: doc.matchId,
        userId: doc.userId,
        username: doc.username,
        type: doc.type,
        selection: doc.selection,
        targetOver: doc.targetOver,
        stakePoints: doc.stakePoints,
        rewardPoints: doc.rewardPoints,
        status: doc.status,
        resolvedOutcome: doc.resolvedOutcome,
        createdAt: doc.createdAt.toISOString(),
        resolvedAt: doc.resolvedAt?.toISOString(),
      }));
    }

    return Array.from(memoryPredictions.values())
      .filter((p) => p.matchId === matchId && p.status === 'pending')
      .filter((p) => !type || p.type === type)
      .map((p) => ({ ...p }));
  },

  async resolve(
    id: string,
    update: { status: PredictionStatus; rewardPoints: number; resolvedOutcome: string },
  ): Promise<PredictionRecord | null> {
    const resolvedAt = new Date();
    if (isMongoConnected()) {
      const doc = await PredictionModel.findByIdAndUpdate(
        id,
        {
          $set: {
            status: update.status,
            rewardPoints: update.rewardPoints,
            resolvedOutcome: update.resolvedOutcome,
            resolvedAt,
          },
        },
        { new: true },
      ).exec();
      if (!doc) return null;
      return {
        id: String(doc._id),
        matchId: doc.matchId,
        userId: doc.userId,
        username: doc.username,
        type: doc.type,
        selection: doc.selection,
        targetOver: doc.targetOver,
        stakePoints: doc.stakePoints,
        rewardPoints: doc.rewardPoints,
        status: doc.status,
        resolvedOutcome: doc.resolvedOutcome,
        createdAt: doc.createdAt.toISOString(),
        resolvedAt: doc.resolvedAt?.toISOString(),
      };
    }

    const record = memoryPredictions.get(id);
    if (!record) return null;
    record.status = update.status;
    record.rewardPoints = update.rewardPoints;
    record.resolvedOutcome = update.resolvedOutcome;
    record.resolvedAt = resolvedAt.toISOString();
    return { ...record };
  },

  clearMemory(): void {
    memoryPredictions.clear();
  },
};
