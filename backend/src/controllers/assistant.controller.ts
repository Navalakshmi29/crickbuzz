import type { NextFunction, Request, Response } from 'express';
import { assistantService } from '../services/assistant.service.js';
import { sendSuccess } from '../utils/apiResponse.js';

export const assistantController = {
  async ask(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const reply = await assistantService.ask({
        question: req.body.question,
        matchId: req.body.matchId,
        userId: req.user?.id,
      });
      sendSuccess(res, reply);
    } catch (error) {
      next(error);
    }
  },
};
