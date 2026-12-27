import { Schema, model, type Document } from 'mongoose';
import type { PredictionStatus, PredictionType } from '@crickpulse/shared';

export interface PredictionDocument extends Document {
  matchId: string;
  userId: string;
  username: string;
  type: PredictionType;
  selection: string;
  targetOver?: number;
  stakePoints: number;
  rewardPoints: number;
  status: PredictionStatus;
  resolvedOutcome?: string;
  resolvedAt?: Date;
  createdAt: Date;
}

const predictionSchema = new Schema<PredictionDocument>(
  {
    matchId: { type: String, required: true, index: true },
    userId: { type: String, required: true, index: true },
    username: { type: String, required: true },
    type: { type: String, enum: ['next_ball', 'over_runs', 'match_winner'], required: true },
    selection: { type: String, required: true },
    targetOver: { type: Number },
    stakePoints: { type: Number, required: true, min: 10 },
    rewardPoints: { type: Number, default: 0 },
    status: { type: String, enum: ['pending', 'won', 'lost'], default: 'pending', index: true },
    resolvedOutcome: { type: String },
    resolvedAt: { type: Date },
  },
  { timestamps: { createdAt: true, updatedAt: false } },
);

predictionSchema.index({ matchId: 1, status: 1, type: 1 });

export const PredictionModel = model<PredictionDocument>('Prediction', predictionSchema);
