export type UserRole = 'user' | 'admin';

export interface UserProfile {
  id: string;
  username: string;
  email: string;
  role: UserRole;
  points: number;
  predictionsTotal: number;
  predictionsCorrect: number;
  currentStreak: number;
  favoriteTeam?: string;
  createdAt: string;
}

export interface AuthResponse {
  user: UserProfile;
  token: string;
}

export interface LeaderboardEntry {
  rank: number;
  userId: string;
  username: string;
  points: number;
  predictionsTotal: number;
  predictionsCorrect: number;
  accuracyPercent: number;
  currentStreak: number;
  favoriteTeam?: string;
}
