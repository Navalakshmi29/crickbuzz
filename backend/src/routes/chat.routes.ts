import { Router } from 'express';
import { chatController } from '../controllers/chat.controller.js';
import { requireAuth } from '../middleware/auth.middleware.js';
import { validateGetChat, validateSendChat } from '../validators/chat.validator.js';

const router = Router();

router.get('/:matchId', validateGetChat, chatController.listByMatch);
router.post('/', requireAuth, validateSendChat, chatController.create);

export default router;
