import { Router } from 'express';
import { assistantController } from '../controllers/assistant.controller.js';
import { optionalAuth } from '../middleware/auth.middleware.js';
import { aiRateLimiter } from '../middleware/rateLimit.middleware.js';
import { validateAskAssistant } from '../validators/assistant.validator.js';

const router = Router();

router.post('/ask', aiRateLimiter, optionalAuth, validateAskAssistant, assistantController.ask);

export default router;
