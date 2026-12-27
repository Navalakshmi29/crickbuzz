import crypto from 'node:crypto';
import mongoose from 'mongoose';
import { STARTING_USER_POINTS, type UserProfile, type UserRole } from '@crickpulse/shared';
import { isMongoConnected } from '../config/database.js';
import { UserModel } from '../models/User.model.js';

export interface StoredUser extends UserProfile {
  passwordHash: string;
}

export interface CreateUserData {
  username: string;
  email: string;
  passwordHash: string;
  role?: UserRole;
  favoriteTeam?: string;
}

const memoryUsers = new Map<string, StoredUser>();

function toStoredUser(doc: {
  _id: unknown;
  username: string;
  email: string;
  passwordHash: string;
  role: UserRole;
  points: number;
  predictionsTotal: number;
  predictionsCorrect: number;
  currentStreak: number;
  favoriteTeam?: string;
  createdAt: Date;
}): StoredUser {
  return {
    id: String(doc._id),
    username: doc.username,
    email: doc.email,
    passwordHash: doc.passwordHash,
    role: doc.role,
    points: doc.points,
    predictionsTotal: doc.predictionsTotal,
    predictionsCorrect: doc.predictionsCorrect,
    currentStreak: doc.currentStreak,
    favoriteTeam: doc.favoriteTeam,
    createdAt: doc.createdAt.toISOString(),
  };
}

export const userRepository = {
  async findByEmail(email: string): Promise<StoredUser | null> {
    const normalized = email.toLowerCase();
    if (isMongoConnected()) {
      const doc = await UserModel.findOne({ email: normalized }).exec();
      return doc ? toStoredUser(doc) : null;
    }
    for (const user of memoryUsers.values()) {
      if (user.email === normalized) {
        return { ...user };
      }
    }
    return null;
  },

  async findByUsername(username: string): Promise<StoredUser | null> {
    const normalized = username.toLowerCase();
    if (isMongoConnected()) {
      const doc = await UserModel.findOne({
        username: new RegExp(`^${normalized.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, 'i'),
      }).exec();
      return doc ? toStoredUser(doc) : null;
    }
    for (const user of memoryUsers.values()) {
      if (user.username.toLowerCase() === normalized) {
        return { ...user };
      }
    }
    return null;
  },

  async findById(id: string): Promise<StoredUser | null> {
    if (isMongoConnected()) {
      if (!mongoose.isValidObjectId(id)) {
        return null;
      }
      const doc = await UserModel.findById(id).exec();
      return doc ? toStoredUser(doc) : null;
    }
    const found = memoryUsers.get(id);
    return found ? { ...found } : null;
  },

  async create(data: CreateUserData): Promise<StoredUser> {
    if (isMongoConnected()) {
      const doc = await UserModel.create({
        username: data.username,
        email: data.email.toLowerCase(),
        passwordHash: data.passwordHash,
        role: data.role ?? 'user',
        favoriteTeam: data.favoriteTeam,
        points: STARTING_USER_POINTS,
      });
      return toStoredUser(doc);
    }

    const user: StoredUser = {
      id: crypto.randomUUID(),
      username: data.username,
      email: data.email.toLowerCase(),
      passwordHash: data.passwordHash,
      role: data.role ?? 'user',
      points: STARTING_USER_POINTS,
      predictionsTotal: 0,
      predictionsCorrect: 0,
      currentStreak: 0,
      favoriteTeam: data.favoriteTeam,
      createdAt: new Date().toISOString(),
    };
    memoryUsers.set(user.id, user);
    return { ...user };
  },

  async updateStats(
    id: string,
    delta: {
      pointsDelta?: number;
      predictionsTotalDelta?: number;
      predictionsCorrectDelta?: number;
      resetStreak?: boolean;
      incrementStreak?: boolean;
    },
  ): Promise<StoredUser | null> {
    if (isMongoConnected()) {
      if (!mongoose.isValidObjectId(id)) {
        return null;
      }
      const inc: Record<string, number> = {};
      if (delta.pointsDelta) inc.points = delta.pointsDelta;
      if (delta.predictionsTotalDelta) inc.predictionsTotal = delta.predictionsTotalDelta;
      if (delta.predictionsCorrectDelta) inc.predictionsCorrect = delta.predictionsCorrectDelta;
      if (delta.incrementStreak) inc.currentStreak = 1;

      const update: Record<string, unknown> = {};
      if (Object.keys(inc).length > 0) update.$inc = inc;
      if (delta.resetStreak) update.$set = { currentStreak: 0 };

      const doc = await UserModel.findByIdAndUpdate(id, update, { new: true }).exec();
      return doc ? toStoredUser(doc) : null;
    }

    const user = memoryUsers.get(id);
    if (!user) {
      return null;
    }
    user.points = Math.max(0, user.points + (delta.pointsDelta ?? 0));
    user.predictionsTotal += delta.predictionsTotalDelta ?? 0;
    user.predictionsCorrect += delta.predictionsCorrectDelta ?? 0;
    if (delta.resetStreak) {
      user.currentStreak = 0;
    } else if (delta.incrementStreak) {
      user.currentStreak += 1;
    }
    return { ...user };
  },

  async listLeaderboard(limit = 20): Promise<StoredUser[]> {
    if (isMongoConnected()) {
      const docs = await UserModel.find()
        .sort({ points: -1, predictionsCorrect: -1, createdAt: 1 })
        .limit(limit)
        .exec();
      return docs.map(toStoredUser);
    }

    return Array.from(memoryUsers.values())
      .sort((a, b) => b.points - a.points || b.predictionsCorrect - a.predictionsCorrect)
      .slice(0, limit)
      .map((u) => ({ ...u }));
  },

  clearMemory(): void {
    memoryUsers.clear();
  },
};
