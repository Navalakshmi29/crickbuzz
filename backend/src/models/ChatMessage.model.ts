import { Schema, model, type Document } from 'mongoose';
import { MAX_CHAT_MESSAGE_LENGTH } from '@crickpulse/shared';

export interface ChatMessageDocument extends Document {
  matchId: string;
  userId: string;
  username: string;
  message: string;
  createdAt: Date;
}

const chatMessageSchema = new Schema<ChatMessageDocument>(
  {
    matchId: { type: String, required: true, index: true },
    userId: { type: String, required: true },
    username: { type: String, required: true },
    message: { type: String, required: true, maxlength: MAX_CHAT_MESSAGE_LENGTH },
  },
  { timestamps: { createdAt: true, updatedAt: false } },
);

chatMessageSchema.index({ matchId: 1, createdAt: -1 });

export const ChatMessageModel = model<ChatMessageDocument>('ChatMessage', chatMessageSchema);
