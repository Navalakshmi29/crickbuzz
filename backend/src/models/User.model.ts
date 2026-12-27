import { Schema, model, type Document } from 'mongoose';
import { STARTING_USER_POINTS, type UserRole } from '@crickpulse/shared';

export interface UserDocument extends Document {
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
  updatedAt: Date;
}

const userSchema = new Schema<UserDocument>(
  {
    username: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      minlength: 3,
      maxlength: 24,
    },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ['user', 'admin'], default: 'user' },
    points: { type: Number, default: STARTING_USER_POINTS, min: 0 },
    predictionsTotal: { type: Number, default: 0, min: 0 },
    predictionsCorrect: { type: Number, default: 0, min: 0 },
    currentStreak: { type: Number, default: 0, min: 0 },
    favoriteTeam: { type: String, trim: true, maxlength: 12 },
  },
  { timestamps: true },
);

userSchema.index({ points: -1, predictionsCorrect: -1 });

export const UserModel = model<UserDocument>('User', userSchema);
