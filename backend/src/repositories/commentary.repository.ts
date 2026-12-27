import crypto from 'node:crypto';
import type { BallEvent } from '@crickpulse/shared';
import { isMongoConnected } from '../config/database.js';
import { CommentaryModel } from '../models/Commentary.model.js';

const memoryCommentary = new Map<string, BallEvent[]>();

export const commentaryRepository = {
  async create(event: Omit<BallEvent, 'id'>): Promise<BallEvent> {
    if (isMongoConnected()) {
      const doc = await CommentaryModel.create({
        matchId: event.matchId,
        inningsNumber: event.inningsNumber,
        overNumber: event.overNumber,
        ballNumber: event.ballNumber,
        overLabel: event.overLabel,
        batterName: event.batterName,
        bowlerName: event.bowlerName,
        runsOffBat: event.runsOffBat,
        extraRuns: event.extraRuns,
        totalRuns: event.totalRuns,
        extraType: event.extraType,
        isBoundaryFour: event.isBoundaryFour,
        isBoundarySix: event.isBoundarySix,
        isWicket: event.isWicket,
        wicketType: event.wicketType,
        commentaryText: event.commentaryText,
      });
      return {
        ...event,
        id: String(doc._id),
        timestamp: doc.createdAt.toISOString(),
      };
    }

    const stored: BallEvent = {
      ...event,
      id: crypto.randomUUID(),
    };
    const existing = memoryCommentary.get(event.matchId) ?? [];
    existing.unshift(stored);
    memoryCommentary.set(event.matchId, existing.slice(0, 200));
    return { ...stored };
  },

  async listByMatch(matchId: string, limit = 30, innings?: number): Promise<BallEvent[]> {
    if (isMongoConnected()) {
      const query: Record<string, string | number> = { matchId };
      if (innings) query.inningsNumber = innings;
      const docs = await CommentaryModel.find(query).sort({ createdAt: -1 }).limit(limit).exec();
      return docs.map((doc) => ({
        id: String(doc._id),
        matchId: doc.matchId,
        inningsNumber: doc.inningsNumber,
        overNumber: doc.overNumber,
        ballNumber: doc.ballNumber,
        overLabel: doc.overLabel,
        batterName: doc.batterName,
        bowlerName: doc.bowlerName,
        runsOffBat: doc.runsOffBat,
        extraRuns: doc.extraRuns,
        totalRuns: doc.totalRuns,
        extraType: doc.extraType,
        isBoundaryFour: doc.isBoundaryFour,
        isBoundarySix: doc.isBoundarySix,
        isWicket: doc.isWicket,
        wicketType: doc.wicketType,
        commentaryText: doc.commentaryText,
        timestamp: doc.createdAt.toISOString(),
      }));
    }

    const existing = memoryCommentary.get(matchId) ?? [];
    return existing
      .filter((e) => !innings || e.inningsNumber === innings)
      .slice(0, limit)
      .map((e) => ({ ...e }));
  },

  clearMemory(): void {
    memoryCommentary.clear();
  },
};
