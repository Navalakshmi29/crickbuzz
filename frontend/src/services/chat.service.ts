import type { ChatMessage } from '@crickpulse/shared';
import { apiClient } from './apiClient.ts';

export const chatService = {
  listByMatch: (matchId: string, limit = 50): Promise<ChatMessage[]> =>
    apiClient.get<ChatMessage[]>(`/chat/${matchId}?limit=${limit}`),
  send: (matchId: string, message: string): Promise<ChatMessage> =>
    apiClient.post<ChatMessage>('/chat', { matchId, message }),
};
