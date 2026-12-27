import type { NextFunction, Request, Response } from 'express';
import { HTTP_STATUS } from '../constants/http.constants.js';
import { AppError } from '../errors/AppError.js';
import { authService } from '../services/auth.service.js';
import { sendSuccess } from '../utils/apiResponse.js';

export const authController = {
  async register(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const result = await authService.register(req.body);
      sendSuccess(res, result, {
        statusCode: HTTP_STATUS.CREATED,
        message: 'Account created successfully',
      });
    } catch (error) {
      next(error);
    }
  },

  async login(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const result = await authService.login(req.body);
      sendSuccess(res, result, { message: 'Signed in successfully' });
    } catch (error) {
      next(error);
    }
  },

  async me(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      if (!req.user) {
        throw AppError.unauthorized();
      }
      const profile = await authService.getCurrentUser(req.user.id);
      sendSuccess(res, profile);
    } catch (error) {
      next(error);
    }
  },
};
