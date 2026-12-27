export const SOCKET_EVENTS = {
  MATCH_JOIN: 'match:join',
  MATCH_LEAVE: 'match:leave',
  MATCH_STATE: 'match:state',
  MATCH_UPDATE: 'match:update',
  MATCH_COMMENTARY: 'match:commentary',
  CHAT_SEND: 'chat:send',
  CHAT_MESSAGE: 'chat:message',
  PREDICTION_RESOLVED: 'prediction:resolved',
  SYSTEM_ERROR: 'system:error',
} as const;

export const SOCKET_ROOMS = {
  match: (matchId: string): string => `match:${matchId}`,
  chat: (matchId: string): string => `chat:${matchId}`,
} as const;
