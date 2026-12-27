import type { Server as HttpServer } from 'node:http';
import { Server } from 'socket.io';
import {
  SOCKET_EVENTS,
  SOCKET_ROOMS,
  type BallEvent,
  type ChatMessage,
  type ClientToServerEvents,
  type MatchSummary,
  type PredictionRecord,
  type ServerToClientEvents,
} from '@crickpulse/shared';
import { env } from '../config/env.js';
import { logger } from '../config/logger.js';
import { registerMatchBroadcastHooks } from '../services/match.service.js';
import { attachSocketAuth } from './socketAuth.middleware.js';
import { registerMatchSocketHandlers } from './matchSocket.handler.js';
import { registerChatSocketHandlers } from './chatSocket.handler.js';

let ioInstance: Server<ClientToServerEvents, ServerToClientEvents> | null = null;

export function initializeSocketServer(
  httpServer: HttpServer,
): Server<ClientToServerEvents, ServerToClientEvents> {
  const origins = env.CORS_ORIGIN.split(',').map((origin) => origin.trim());

  const io = new Server<ClientToServerEvents, ServerToClientEvents>(httpServer, {
    cors: {
      origin: origins,
      credentials: true,
    },
  });

  io.use(attachSocketAuth);

  io.on('connection', (socket) => {
    logger.debug('WebSocket client connected', { socketId: socket.id });
    registerMatchSocketHandlers(socket);
    registerChatSocketHandlers(io, socket);

    socket.on('disconnect', () => {
      logger.debug('WebSocket client disconnected', { socketId: socket.id });
    });
  });

  registerMatchBroadcastHooks({
    onMatchUpdate: (match: MatchSummary, ballEvent: BallEvent) => {
      io.to(SOCKET_ROOMS.match(match.id)).emit(SOCKET_EVENTS.MATCH_UPDATE, { match, ballEvent });
      io.to(SOCKET_ROOMS.match(match.id)).emit(SOCKET_EVENTS.MATCH_COMMENTARY, ballEvent);
    },
    onPredictionsResolved: (matchId: string, resolved: PredictionRecord[]) => {
      io.to(SOCKET_ROOMS.match(matchId)).emit(SOCKET_EVENTS.PREDICTION_RESOLVED, {
        matchId,
        resolved,
      });
    },
  });

  ioInstance = io;
  logger.info('WebSocket server initialized');
  return io;
}

export function emitChatMessage(message: ChatMessage): void {
  ioInstance?.to(SOCKET_ROOMS.chat(message.matchId)).emit(SOCKET_EVENTS.CHAT_MESSAGE, message);
}

export function closeSocketServer(): void {
  ioInstance?.close();
  ioInstance = null;
}
