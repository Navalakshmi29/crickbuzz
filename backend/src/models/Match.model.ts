import { Schema, model, type Document } from 'mongoose';
import type { InningsState, MatchFormat, MatchStatus, TeamInfo } from '@crickpulse/shared';

export interface MatchDocument extends Document {
  slug: string;
  seriesName: string;
  venue: string;
  format: MatchFormat;
  maxOvers: number;
  status: MatchStatus;
  teamA: TeamInfo;
  teamB: TeamInfo;
  tossSummary: string;
  statusNote: string;
  currentInnings: 1 | 2;
  innings: InningsState[];
  startTime: Date;
  createdAt: Date;
  updatedAt: Date;
}

const teamInfoSchema = new Schema<TeamInfo>(
  {
    code: { type: String, required: true },
    name: { type: String, required: true },
    shortName: { type: String, required: true },
    color: { type: String, required: true },
  },
  { _id: false },
);

const batterSchema = new Schema(
  {
    playerId: { type: String, required: true },
    name: { type: String, required: true },
    runs: { type: Number, default: 0 },
    balls: { type: Number, default: 0 },
    fours: { type: Number, default: 0 },
    sixes: { type: Number, default: 0 },
    strikeRate: { type: Number, default: 0 },
    isOut: { type: Boolean, default: false },
    dismissalText: { type: String },
    isOnStrike: { type: Boolean, default: false },
  },
  { _id: false },
);

const bowlerSchema = new Schema(
  {
    playerId: { type: String, required: true },
    name: { type: String, required: true },
    overs: { type: Number, default: 0 },
    ballsBowled: { type: Number, default: 0 },
    maidens: { type: Number, default: 0 },
    runsConceded: { type: Number, default: 0 },
    wickets: { type: Number, default: 0 },
    economy: { type: Number, default: 0 },
    isActiveBowler: { type: Boolean, default: false },
  },
  { _id: false },
);

const inningsSchema = new Schema<InningsState>(
  {
    inningsNumber: { type: Number, enum: [1, 2], required: true },
    battingTeamCode: { type: String, required: true },
    bowlingTeamCode: { type: String, required: true },
    runs: { type: Number, default: 0 },
    wickets: { type: Number, default: 0 },
    overs: { type: Number, default: 0 },
    ballsBowled: { type: Number, default: 0 },
    extras: { type: Number, default: 0 },
    runRate: { type: Number, default: 0 },
    target: { type: Number },
    requiredRunRate: { type: Number },
    batters: { type: [batterSchema], default: [] },
    bowlers: { type: [bowlerSchema], default: [] },
    recentBalls: { type: [String], default: [] },
  },
  { _id: false },
);

const matchSchema = new Schema<MatchDocument>(
  {
    slug: { type: String, required: true, unique: true },
    seriesName: { type: String, required: true },
    venue: { type: String, required: true },
    format: { type: String, enum: ['T20', 'ODI', 'TEST'], required: true },
    maxOvers: { type: Number, required: true },
    status: {
      type: String,
      enum: ['upcoming', 'live', 'innings_break', 'completed'],
      default: 'upcoming',
    },
    teamA: { type: teamInfoSchema, required: true },
    teamB: { type: teamInfoSchema, required: true },
    tossSummary: { type: String, required: true },
    statusNote: { type: String, required: true },
    currentInnings: { type: Number, enum: [1, 2], default: 1 },
    innings: { type: [inningsSchema], default: [] },
    startTime: { type: Date, required: true },
  },
  { timestamps: true },
);

matchSchema.index({ status: 1, startTime: -1 });

export const MatchModel = model<MatchDocument>('Match', matchSchema);
