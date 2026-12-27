import rateLimit from 'express-rate-limit';
import { ERROR_CODES, HTTP_STATUS } from '../constants/http.constants.js';
import { isTest } from '../config/env.js';

function createLimiter(windowMs: number, max: number, message: string) {
  return rateLimit({
    windowMs,
    max: isTest ? 10000 : max,
    standardHeaders: true,
    legacyHeaders: false,
    handler: (_req, res) => {
      res.status(HTTP_STATUS.TOO_MANY_REQUESTS).json({
        success: false,
        error: {
          code: ERROR_CODES.RATE_LIMITED,
          message,
        },
        timestamp: new Date().toISOString(),
      });
    },
  });
}

export const apiRateLimiter = createLimiter(
  60 * 1000,
  120,
  'Too many requests. Please slow down and try again shortly.',
);

export const authRateLimiter = createLimiter(
  15 * 60 * 1000,
  30,
  'Too many authentication attempts. Please try again in 15 minutes.',
);

export const aiRateLimiter = createLimiter(
  60 * 1000,
  20,
  'AI assistant rate limit reached. Please wait a minute before asking again.',
);
