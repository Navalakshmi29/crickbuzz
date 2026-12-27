import { Schema, model, type Document } from 'mongoose';

export interface AssistantLogDocument extends Document {
  userId?: string;
  matchId?: string;
  question: string;
  answer: string;
  source: 'gemini' | 'fallback' | 'guardrail';
  createdAt: Date;
}

const assistantLogSchema = new Schema<AssistantLogDocument>(
  {
    userId: { type: String },
    matchId: { type: String },
    question: { type: String, required: true },
    answer: { type: String, required: true },
    source: { type: String, enum: ['gemini', 'fallback', 'guardrail'], required: true },
  },
  { timestamps: { createdAt: true, updatedAt: false } },
);

export const AssistantLogModel = model<AssistantLogDocument>('AssistantLog', assistantLogSchema);
