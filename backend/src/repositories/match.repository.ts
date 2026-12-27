import crypto from 'node:crypto';
import mongoose from 'mongoose';
import type { MatchFormat, MatchStatus, MatchSummary } from '@crickpulse/shared';
import { isMongoConnected } from '../config/database.js';
import { MatchModel } from '../models/Match.model.js';

const memoryMatches = new Map<string, MatchSummary>();

function toMatchSummary(doc: {
  _id: unknown;
  slug: string;
  seriesName: string;
  venue: string;
  format: MatchFormat;
  maxOvers: number;
  status: MatchStatus;
  teamA: MatchSummary['teamA'];
  teamB: MatchSummary['teamB'];
  tossSummary: string;
  statusNote: string;
  currentInnings: 1 | 2;
  innings: MatchSummary['innings'];
  startTime: Date;
  updatedAt: Date;
}): MatchSummary {
  return {
    id: String(doc._id),
    slug: doc.slug,
    seriesName: doc.seriesName,
    venue: doc.venue,
    format: doc.format,
    maxOvers: doc.maxOvers,
    status: doc.status,
    teamA: doc.teamA,
    teamB: doc.teamB,
    tossSummary: doc.tossSummary,
    statusNote: doc.statusNote,
    currentInnings: doc.currentInnings,
    innings: doc.innings,
    startTime: doc.startTime.toISOString(),
    updatedAt: doc.updatedAt.toISOString(),
  };
}

function cloneMatch(match: MatchSummary): MatchSummary {
  return structuredClone(match);
}

export const matchRepository = {
  async list(filters?: { status?: MatchStatus; format?: MatchFormat }): Promise<MatchSummary[]> {
    if (isMongoConnected()) {
      const query: Record<string, string> = {};
      if (filters?.status) query.status = filters.status;
      if (filters?.format) query.format = filters.format;
      const docs = await MatchModel.find(query).sort({ startTime: -1 }).exec();
      return docs.map(toMatchSummary);
    }

    return Array.from(memoryMatches.values())
      .filter((m) => !filters?.status || m.status === filters.status)
      .filter((m) => !filters?.format || m.format === filters.format)
      .sort((a, b) => b.startTime.localeCompare(a.startTime))
      .map(cloneMatch);
  },

  async findById(id: string): Promise<MatchSummary | null> {
    if (isMongoConnected()) {
      if (!mongoose.isValidObjectId(id)) {
        return null;
      }
      const doc = await MatchModel.findById(id).exec();
      return doc ? toMatchSummary(doc) : null;
    }
    const found = memoryMatches.get(id);
    return found ? cloneMatch(found) : null;
  },

  async findBySlug(slug: string): Promise<MatchSummary | null> {
    if (isMongoConnected()) {
      const doc = await MatchModel.findOne({ slug }).exec();
      return doc ? toMatchSummary(doc) : null;
    }
    for (const match of memoryMatches.values()) {
      if (match.slug === slug) {
        return cloneMatch(match);
      }
    }
    return null;
  },

  async save(match: MatchSummary): Promise<MatchSummary> {
    const updatedAt = new Date().toISOString();
    if (isMongoConnected()) {
      const doc = await MatchModel.findOneAndUpdate(
        { slug: match.slug },
        {
          $set: {
            seriesName: match.seriesName,
            venue: match.venue,
            format: match.format,
            maxOvers: match.maxOvers,
            status: match.status,
            teamA: match.teamA,
            teamB: match.teamB,
            tossSummary: match.tossSummary,
            statusNote: match.statusNote,
            currentInnings: match.currentInnings,
            innings: match.innings,
            startTime: new Date(match.startTime),
          },
        },
        { upsert: true, new: true },
      ).exec();
      return toMatchSummary(doc);
    }

    const stored: MatchSummary = {
      ...cloneMatch(match),
      id: match.id || crypto.randomUUID(),
      updatedAt,
    };
    memoryMatches.set(stored.id, stored);
    return cloneMatch(stored);
  },

  async count(): Promise<number> {
    if (isMongoConnected()) {
      return MatchModel.countDocuments().exec();
    }
    return memoryMatches.size;
  },

  clearMemory(): void {
    memoryMatches.clear();
  },
};
