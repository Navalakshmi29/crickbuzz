import type { NextFunction, Request, Response } from 'express';
import { ZodError } from 'zod';
import { AppError } from './AppError.js';
import { ERROR_CODES, HTTP_STATUS } from '../constants/http.constants.js';
import { logger } from '../config/logger.js';
import { isProduction } from '../config/env.js';
import type { ApiErrorResponse } from '@crickpulse/shared';

export function notFoundHandler(req: Request, _res: Response, next: NextFunction): void {
  next(AppError.notFound(`Route not found: ${req.method} ${req.originalUrl}`));
}

export function errorHandler(err: unknown, req: Request, res: Response, _next: NextFunction): void {
  let statusCode: number = HTTP_STATUS.INTERNAL_SERVER_ERROR;
  let code: string = ERROR_CODES.INTERNAL_ERROR;
  let message = 'An unexpected server error occurred';
  let details: ApiErrorResponse['error']['details'];

  if (err instanceof AppError) {
    statusCode = err.statusCode;
    code = err.code;
    message = err.message;
    details = err.details;
  } else if (err instanceof ZodError) {
    statusCode = HTTP_STATUS.BAD_REQUEST;
    code = ERROR_CODES.VALIDATION_ERROR;
    message = 'Request validation failed';
    details = err.issues.map((issue) => ({
      field: issue.path.join('.'),
      message: issue.message,
    }));
  } else if (err instanceof SyntaxError && 'body' in err) {
    statusCode = HTTP_STATUS.BAD_REQUEST;
    code = ERROR_CODES.BAD_REQUEST;
    message = 'Invalid JSON payload';
  } else if (err instanceof Error) {
    message = isProduction ? message : err.message;
  }

  if (statusCode >= 500) {
    logger.error('Unhandled request error', {
      requestId: req.requestId,
      method: req.method,
      path: req.originalUrl,
      statusCode,
      error: err instanceof Error ? err.message : String(err),
      stack: err instanceof Error ? err.stack : undefined,
    });
  } else {
    logger.warn('Operational request error', {
      requestId: req.requestId,
      method: req.method,
      path: req.originalUrl,
      statusCode,
      code,
      message,
    });
  }

  const payload: ApiErrorResponse = {
    success: false,
    error: {
      code,
      message,
      ...(details && details.length > 0 ? { details } : {}),
    },
    timestamp: new Date().toISOString(),
  };

  res.status(statusCode).json(payload);
}
