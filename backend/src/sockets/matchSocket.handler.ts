import type { Socket } from 'socket.io';
import {
  SOCKET_EVENTS,
  SOCKET_ROOMS,
  type ClientToServerEvents,
  type ServerToClientEvents,
} from '@crickpulse/shared';
import { matchRepository } from '../repositories/match.repository.js';
import { logger } from '../config/logger.js';

export function registerMatchSocketHandlers(
  socket: Socket<ClientToServerEvents, ServerToClientEvents>,
): void {
  socket.on(SOCKET_EVENTS.MATCH_JOIN, async (matchId: string) => {
    if (!matchId || typeof matchId !== 'string') {
      return;
    }
    await socket.join(SOCKET_ROOMS.match(matchId));
    await socket.join(SOCKET_ROOMS.chat(matchId));

    const match = await matchRepository.findById(matchId);
    if (match) {
      socket.emit(SOCKET_EVENTS.MATCH_STATE, match);
    }
    logger.debug('Socket joined match room', { socketId: socket.id, matchId });
  });

  socket.on(SOCKET_EVENTS.MATCH_LEAVE, async (matchId: string) => {
    if (!matchId || typeof matchId !== 'string') {
      return;
    }
    await socket.leave(SOCKET_ROOMS.match(matchId));
    await socket.leave(SOCKET_ROOMS.chat(matchId));
    logger.debug('Socket left match room', { socketId: socket.id, matchId });
  });
}
