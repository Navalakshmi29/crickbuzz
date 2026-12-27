import { Router } from 'express';
import healthRoutes from './health.routes.js';
import authRoutes from './auth.routes.js';
import matchRoutes from './match.routes.js';
import predictionRoutes from './prediction.routes.js';
import leaderboardRoutes from './leaderboard.routes.js';
import chatRoutes from './chat.routes.js';
import assistantRoutes from './assistant.routes.js';

const apiRouter = Router();

apiRouter.use('/health', healthRoutes);
apiRouter.use('/auth', authRoutes);
apiRouter.use('/matches', matchRoutes);
apiRouter.use('/predictions', predictionRoutes);
apiRouter.use('/leaderboard', leaderboardRoutes);
apiRouter.use('/chat', chatRoutes);
apiRouter.use('/assistant', assistantRoutes);

export default apiRouter;
