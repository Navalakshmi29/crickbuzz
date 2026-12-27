import { io, type Socket } from 'socket.io-client';
import type { ClientToServerEvents, ServerToClientEvents } from '@crickpulse/shared';
import { SOCKET_URL } from '../constants/app.constants.ts';

export type TypedSocket = Socket<ServerToClientEvents, ClientToServerEvents>;

export function createSocketConnection(token?: string | null): TypedSocket {
  return io(SOCKET_URL, {
    transports: ['websocket', 'polling'],
    autoConnect: true,
    auth: token ? { token } : undefined,
  });
}
