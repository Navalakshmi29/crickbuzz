import { chatQuerySchema, matchIdParamSchema, sendChatMessageSchema } from '@crickpulse/shared';
import { validate } from './validate.js';

export const validateGetChat = validate({ params: matchIdParamSchema, query: chatQuerySchema });
export const validateSendChat = validate({ body: sendChatMessageSchema });
