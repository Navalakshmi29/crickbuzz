import type { NextFunction, Request, Response } from 'express';
import type { MatchFormat, MatchStatus } from '@crickpulse/shared';
import { matchService } from '../services/match.service.js';
import { sendSuccess } from '../utils/apiResponse.js';

export const matchController = {
  async list(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const matches = await matchService.listMatches({
        status: req.query.status as MatchStatus | undefined,
        format: req.query.format as MatchFormat | undefined,
      });
      sendSuccess(res, matches);
    } catch (error) {
      next(error);
    }
  },

  async getById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const detail = await matchService.getMatchDetail(String(req.params.matchId));
      sendSuccess(res, detail);
    } catch (error) {
      next(error);
    }
  },

  async getCommentary(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const limit = Number(req.query.limit ?? 30);
      const innings = req.query.innings ? Number(req.query.innings) : undefined;
      const commentary = await matchService.getCommentary(
        String(req.params.matchId),
        limit,
        innings,
      );
      sendSuccess(res, commentary);
    } catch (error) {
      next(error);
    }
  },

  async simulate(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const count = Number(req.body.count ?? 1);
      const result = await matchService.simulateDeliveries(String(req.params.matchId), count);
      sendSuccess(res, result, { message: `Simulated ${result.events.length} delivery(ies)` });
    } catch (error) {
      next(error);
    }
  },
};
