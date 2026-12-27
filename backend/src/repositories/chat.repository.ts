import crypto from 'node:crypto';
import type { ChatMessage } from '@crickpulse/shared';
import { isMongoConnected } from '../config/database.js';
import { ChatMessageModel } from '../models/ChatMessage.model.js';

const memoryChats = new Map<string, ChatMessage[]>();

export const chatRepository = {
  async create(data: Omit<ChatMessage, 'id' | 'createdAt'>): Promise<ChatMessage> {
    if (isMongoConnected()) {
      const doc = await ChatMessageModel.create(data);
      return {
        id: String(doc._id),
        matchId: doc.matchId,
        userId: doc.userId,
        username: doc.username,
        message: doc.message,
        createdAt: doc.createdAt.toISOString(),
      };
    }

    const stored: ChatMessage = {
      ...data,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };
    const existing = memoryChats.get(data.matchId) ?? [];
    existing.push(stored);
    memoryChats.set(data.matchId, existing.slice(-200));
    return { ...stored };
  },

  async listByMatch(matchId: string, limit = 50): Promise<ChatMessage[]> {
    if (isMongoConnected()) {
      const docs = await ChatMessageModel.find({ matchId })
        .sort({ createdAt: -1 })
        .limit(limit)
        .exec();
      return docs.reverse().map((doc) => ({
        id: String(doc._id),
        matchId: doc.matchId,
        userId: doc.userId,
        username: doc.username,
        message: doc.message,
        createdAt: doc.createdAt.toISOString(),
      }));
    }

    const existing = memoryChats.get(matchId) ?? [];
    return existing.slice(-limit).map((m) => ({ ...m }));
  },

  clearMemory(): void {
    memoryChats.clear();
  },
};
