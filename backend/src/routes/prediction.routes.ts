import { Router } from 'express';
import { predictionController } from '../controllers/prediction.controller.js';
import { requireAuth } from '../middleware/auth.middleware.js';
import { validateCreatePrediction } from '../validators/prediction.validator.js';

const router = Router();

router.use(requireAuth);
router.get('/mine', predictionController.listMine);
router.post('/', validateCreatePrediction, predictionController.create);

export default router;
