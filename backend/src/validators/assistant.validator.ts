import { askAssistantSchema } from '@crickpulse/shared';
import { validate } from './validate.js';

export const validateAskAssistant = validate({ body: askAssistantSchema });
