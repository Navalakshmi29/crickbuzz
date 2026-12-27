import jwt from 'jsonwebtoken';
import type { SignOptions } from 'jsonwebtoken';
import type { UserRole } from '@crickpulse/shared';
import { env } from '../config/env.js';

export interface JwtTokenPayload {
  sub: string;
  username: string;
  email: string;
  role: UserRole;
}

export function signAuthToken(payload: JwtTokenPayload): string {
  const options: SignOptions = {
    expiresIn: env.JWT_EXPIRES_IN as SignOptions['expiresIn'],
  };
  return jwt.sign(payload, env.JWT_SECRET, options);
}

export function verifyAuthToken(token: string): JwtTokenPayload {
  return jwt.verify(token, env.JWT_SECRET) as JwtTokenPayload;
}
