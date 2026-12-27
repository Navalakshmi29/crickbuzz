import type { NextFunction, Request, Response } from 'express';
import type { ZodTypeAny } from 'zod';
import { AppError } from '../errors/AppError.js';

interface ValidationTarget {
  body?: ZodTypeAny;
  query?: ZodTypeAny;
  params?: ZodTypeAny;
}

export function validate(target: ValidationTarget) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    try {
      if (target.body) {
        const result = target.body.safeParse(req.body);
        if (!result.success) {
          throw AppError.validation(
            result.error.issues.map((issue) => ({
              field: issue.path.join('.'),
              message: issue.message,
            })),
          );
        }
        req.body = result.data;
      }

      if (target.query) {
        const result = target.query.safeParse(req.query);
        if (!result.success) {
          throw AppError.validation(
            result.error.issues.map((issue) => ({
              field: issue.path.join('.'),
              message: issue.message,
            })),
            'Invalid query parameters',
          );
        }
        Object.assign(req.query, result.data);
      }

      if (target.params) {
        const result = target.params.safeParse(req.params);
        if (!result.success) {
          throw AppError.validation(
            result.error.issues.map((issue) => ({
              field: issue.path.join('.'),
              message: issue.message,
            })),
            'Invalid route parameters',
          );
        }
        Object.assign(req.params, result.data);
      }

      next();
    } catch (error) {
      next(error);
    }
  };
}
