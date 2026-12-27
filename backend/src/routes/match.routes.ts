import { Router } from 'express';
import { matchController } from '../controllers/match.controller.js';
import {
  validateCommentary,
  validateMatchId,
  validateMatchList,
  validateSimulateBall,
} from '../validators/match.validator.js';

const router = Router();

router.get('/', validateMatchList, matchController.list);
router.get('/:matchId', validateMatchId, matchController.getById);
router.get('/:matchId/commentary', validateCommentary, matchController.getCommentary);
router.post('/:matchId/simulate', validateSimulateBall, matchController.simulate);

export default router;
