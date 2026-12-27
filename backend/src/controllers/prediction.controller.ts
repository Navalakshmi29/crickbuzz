import type { NextFunction, Request, Response } from 'express';
import { HTTP_STATUS } from '../constants/http.constants.js';
import { AppError } from '../errors/AppError.js';
import { predictionService } from '../services/prediction.service.js';
import { sendSuccess } from '../utils/apiResponse.js';

export const predictionController = {
  async create(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      if (!req.user) {
        throw AppError.unauthorized();
      }
      const record = await predictionService.placePrediction(
        req.user.id,
        req.user.username,
        req.body,
      );
      sendSuccess(res, record, {
        statusCode: HTTP_STATUS.CREATED,
        message: 'Prediction placed',
      });
    } catch (error) {
      next(error);
    }
  },

  async listMine(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      if (!req.user) {
        throw AppError.unauthorized();
      }
      const predictions = await predictionService.listUserPredictions(req.user.id);
      sendSuccess(res, predictions);
    } catch (error) {
      next(error);
    }
  },
};
