import type { Response } from 'express';
import type { ApiResponse, PaginationMeta } from '@crickpulse/shared';
import { HTTP_STATUS } from '../constants/http.constants.js';

export function sendSuccess<T>(
  res: Response,
  data: T,
  options?: { statusCode?: number; message?: string; meta?: PaginationMeta },
): void {
  const payload: ApiResponse<T> = {
    success: true,
    data,
    ...(options?.message ? { message: options.message } : {}),
    ...(options?.meta ? { meta: options.meta } : {}),
    timestamp: new Date().toISOString(),
  };

  res.status(options?.statusCode ?? HTTP_STATUS.OK).json(payload);
}
