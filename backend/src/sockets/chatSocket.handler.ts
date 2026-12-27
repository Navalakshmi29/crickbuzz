import type { Server, Socket } from 'socket.io';
import {
  SOCKET_EVENTS,
  SOCKET_ROOMS,
  sendChatMessageSchema,
  type ClientToServerEvents,
  type ServerToClientEvents,
} from '@crickpulse/shared';
import { chatService } from '../services/chat.service.js';
import type { SocketData } from './socketAuth.middleware.js';

export function registerChatSocketHandlers(
  io: Server<ClientToServerEvents, ServerToClientEvents>,
  socket: Socket<ClientToServerEvents, ServerToClientEvents>,
): void {
  socket.on(SOCKET_EVENTS.CHAT_SEND, async (rawPayload) => {
    const user = (socket.data as SocketData).user;
    if (!user) {
      socket.emit(SOCKET_EVENTS.SYSTEM_ERROR, {
        code: 'UNAUTHORIZED',
        message: 'Sign in to post messages in live match chat.',
      });
      return;
    }

    const parsed = sendChatMessageSchema.safeParse(rawPayload);
    if (!parsed.success) {
      socket.emit(SOCKET_EVENTS.SYSTEM_ERROR, {
        code: 'VALIDATION_ERROR',
        message: parsed.error.issues[0]?.message ?? 'Invalid chat message',
      });
      return;
    }

    try {
      const saved = await chatService.postMessage(
        parsed.data.matchId,
        user.id,
        user.username,
        parsed.data.message,
      );
      io.to(SOCKET_ROOMS.chat(saved.matchId)).emit(SOCKET_EVENTS.CHAT_MESSAGE, saved);
    } catch (error) {
      socket.emit(SOCKET_EVENTS.SYSTEM_ERROR, {
        code: 'CHAT_ERROR',
        message: error instanceof Error ? error.message : 'Unable to send chat message',
      });
    }
  });
}
