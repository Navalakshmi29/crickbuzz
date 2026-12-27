import { createPredictionSchema } from '@crickpulse/shared';
import { validate } from './validate.js';

export const validateCreatePrediction = validate({ body: createPredictionSchema });
