import type { NextFunction, Request, Response } from 'express';
import { HTTP_STATUS } from '../constants/http.constants.js';
import { AppError } from '../errors/AppError.js';
import { chatService } from '../services/chat.service.js';
import { emitChatMessage } from '../sockets/socketServer.js';
import { sendSuccess } from '../utils/apiResponse.js';

export const chatController = {
  async listByMatch(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const limit = Number(req.query.limit ?? 50);
      const messages = await chatService.listMessages(String(req.params.matchId), limit);
      sendSuccess(res, messages);
    } catch (error) {
      next(error);
    }
  },

  async create(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      if (!req.user) {
        throw AppError.unauthorized();
      }
      const saved = await chatService.postMessage(
        req.body.matchId,
        req.user.id,
        req.user.username,
        req.body.message,
      );
      emitChatMessage(saved);
      sendSuccess(res, saved, { statusCode: HTTP_STATUS.CREATED });
    } catch (error) {
      next(error);
    }
  },
};
