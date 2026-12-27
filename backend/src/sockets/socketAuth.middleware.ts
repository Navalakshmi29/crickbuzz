import type { Socket } from 'socket.io';
import type { AuthenticatedUser } from '../types/express.js';
import { verifyAuthToken } from '../utils/jwt.js';

export interface SocketData {
  user?: AuthenticatedUser;
}

export function attachSocketAuth(socket: Socket, next: (err?: Error) => void): void {
  const token =
    typeof socket.handshake.auth?.token === 'string' ? socket.handshake.auth.token : undefined;

  if (!token) {
    // Allow anonymous spectators to receive live match scores; chat:send checks auth.
    return next();
  }

  try {
    const payload = verifyAuthToken(token);
    (socket.data as SocketData).user = {
      id: payload.sub,
      username: payload.username,
      email: payload.email,
      role: payload.role,
    };
  } catch {
    // Do not block public scoreboard streaming on an expired token.
  }

  next();
}
