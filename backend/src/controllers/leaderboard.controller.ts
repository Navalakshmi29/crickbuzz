import type { NextFunction, Request, Response } from 'express';
import { leaderboardService } from '../services/leaderboard.service.js';
import { sendSuccess } from '../utils/apiResponse.js';

export const leaderboardController = {
  async getTop(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const requested = Number(req.query.limit ?? 20);
      const limit = Number.isFinite(requested) ? Math.min(Math.max(requested, 1), 100) : 20;
      const entries = await leaderboardService.getTopEntries(limit);
      sendSuccess(res, entries);
    } catch (error) {
      next(error);
    }
  },
};
