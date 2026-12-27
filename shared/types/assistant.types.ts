export type AssistantRole = 'user' | 'assistant';

export interface AssistantMessage {
  id: string;
  role: AssistantRole;
  content: string;
  source?: 'gemini' | 'fallback' | 'guardrail';
  createdAt: string;
}

export interface AssistantAskResponse {
  answer: string;
  source: 'gemini' | 'fallback' | 'guardrail';
  matchId?: string;
  suggestions: string[];
  createdAt: string;
}
