import type { NextFunction, Request, Response } from 'express';
import type { UserRole } from '@crickpulse/shared';
import { AUTH_HEADER_PREFIX } from '../constants/auth.constants.js';
import { AppError } from '../errors/AppError.js';
import { verifyAuthToken } from '../utils/jwt.js';

function extractToken(req: Request): string | null {
  const header = req.headers.authorization;
  if (!header || !header.startsWith(AUTH_HEADER_PREFIX)) {
    return null;
  }
  const token = header.slice(AUTH_HEADER_PREFIX.length).trim();
  return token.length > 0 ? token : null;
}

export function requireAuth(req: Request, _res: Response, next: NextFunction): void {
  const token = extractToken(req);
  if (!token) {
    return next(AppError.unauthorized('Missing Bearer authentication token'));
  }

  try {
    const payload = verifyAuthToken(token);
    req.user = {
      id: payload.sub,
      username: payload.username,
      email: payload.email,
      role: payload.role,
    };
    next();
  } catch {
    next(AppError.unauthorized('Invalid or expired authentication token'));
  }
}

export function optionalAuth(req: Request, _res: Response, next: NextFunction): void {
  const token = extractToken(req);
  if (!token) {
    return next();
  }

  try {
    const payload = verifyAuthToken(token);
    req.user = {
      id: payload.sub,
      username: payload.username,
      email: payload.email,
      role: payload.role,
    };
  } catch {
    // Ignore invalid optional tokens; endpoint remains publicly accessible
  }
  next();
}

export function requireRole(...roles: UserRole[]) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    if (!req.user) {
      return next(AppError.unauthorized());
    }
    if (!roles.includes(req.user.role)) {
      return next(AppError.forbidden('Insufficient role permissions'));
    }
    next();
  };
}
