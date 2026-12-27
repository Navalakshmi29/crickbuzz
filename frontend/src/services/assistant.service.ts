import type { AssistantAskResponse } from '@crickpulse/shared';
import { apiClient } from './apiClient.ts';

export const assistantService = {
  ask: (question: string, matchId?: string): Promise<AssistantAskResponse> =>
    apiClient.post<AssistantAskResponse>('/assistant/ask', { question, matchId }),
};
