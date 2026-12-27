import type { AuthResponse, LoginInput, RegisterInput, UserProfile } from '@crickpulse/shared';
import { AppError } from '../errors/AppError.js';
import { userRepository, type StoredUser } from '../repositories/user.repository.js';
import { hashPassword, verifyPassword } from '../utils/password.js';
import { signAuthToken } from '../utils/jwt.js';

function sanitizeUser(user: StoredUser): UserProfile {
  const { passwordHash: _passwordHash, ...profile } = user;
  return profile;
}

export const authService = {
  async register(input: RegisterInput): Promise<AuthResponse> {
    const existingEmail = await userRepository.findByEmail(input.email);
    if (existingEmail) {
      throw AppError.conflict('An account with this email already exists');
    }

    const existingUsername = await userRepository.findByUsername(input.username);
    if (existingUsername) {
      throw AppError.conflict('This username is already taken');
    }

    const passwordHash = await hashPassword(input.password);
    const user = await userRepository.create({
      username: input.username,
      email: input.email,
      passwordHash,
      favoriteTeam: input.favoriteTeam,
    });

    const token = signAuthToken({
      sub: user.id,
      username: user.username,
      email: user.email,
      role: user.role,
    });

    return { user: sanitizeUser(user), token };
  },

  async login(input: LoginInput): Promise<AuthResponse> {
    const user = await userRepository.findByEmail(input.email);
    if (!user) {
      throw AppError.unauthorized('Invalid email or password');
    }

    const valid = await verifyPassword(input.password, user.passwordHash);
    if (!valid) {
      throw AppError.unauthorized('Invalid email or password');
    }

    const token = signAuthToken({
      sub: user.id,
      username: user.username,
      email: user.email,
      role: user.role,
    });

    return { user: sanitizeUser(user), token };
  },

  async getCurrentUser(userId: string): Promise<UserProfile> {
    const user = await userRepository.findById(userId);
    if (!user) {
      throw AppError.notFound('User account not found');
    }
    return sanitizeUser(user);
  },
};
