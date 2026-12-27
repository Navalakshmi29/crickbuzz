import { Schema, model, type Document } from 'mongoose';
import type { ExtraType, WicketType } from '@crickpulse/shared';

export interface CommentaryDocument extends Document {
  matchId: string;
  inningsNumber: 1 | 2;
  overNumber: number;
  ballNumber: number;
  overLabel: string;
  batterName: string;
  bowlerName: string;
  runsOffBat: number;
  extraRuns: number;
  totalRuns: number;
  extraType: ExtraType;
  isBoundaryFour: boolean;
  isBoundarySix: boolean;
  isWicket: boolean;
  wicketType?: WicketType;
  commentaryText: string;
  createdAt: Date;
}

const commentarySchema = new Schema<CommentaryDocument>(
  {
    matchId: { type: String, required: true, index: true },
    inningsNumber: { type: Number, enum: [1, 2], required: true },
    overNumber: { type: Number, required: true },
    ballNumber: { type: Number, required: true },
    overLabel: { type: String, required: true },
    batterName: { type: String, required: true },
    bowlerName: { type: String, required: true },
    runsOffBat: { type: Number, required: true },
    extraRuns: { type: Number, required: true },
    totalRuns: { type: Number, required: true },
    extraType: {
      type: String,
      enum: ['none', 'wide', 'no_ball', 'bye', 'leg_bye'],
      default: 'none',
    },
    isBoundaryFour: { type: Boolean, default: false },
    isBoundarySix: { type: Boolean, default: false },
    isWicket: { type: Boolean, default: false },
    wicketType: {
      type: String,
      enum: ['bowled', 'caught', 'lbw', 'run_out', 'stumped', 'hit_wicket'],
    },
    commentaryText: { type: String, required: true },
  },
  { timestamps: { createdAt: true, updatedAt: false } },
);

commentarySchema.index({ matchId: 1, inningsNumber: 1, createdAt: -1 });

export const CommentaryModel = model<CommentaryDocument>('Commentary', commentarySchema);
