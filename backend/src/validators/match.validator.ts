import {
  commentaryQuerySchema,
  matchIdParamSchema,
  matchListQuerySchema,
  simulateBallBodySchema,
} from '@crickpulse/shared';
import { validate } from './validate.js';

export const validateMatchList = validate({ query: matchListQuerySchema });
export const validateMatchId = validate({ params: matchIdParamSchema });
export const validateCommentary = validate({
  params: matchIdParamSchema,
  query: commentaryQuerySchema,
});
export const validateSimulateBall = validate({
  params: matchIdParamSchema,
  body: simulateBallBodySchema,
});
