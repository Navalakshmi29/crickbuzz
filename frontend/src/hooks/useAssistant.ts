import { useCallback, useState } from 'react';
import type { AssistantMessage } from '@crickpulse/shared';
import { assistantService } from '../services/assistant.service.ts';

const INITIAL_WELCOME: AssistantMessage = {
  id: 'welcome',
  role: 'assistant',
  source: 'fallback',
  content:
    'Ask me about the live score, chase equation, bowling plans, powerplay strategy, or cricket rules like LBW and DRS.',
  createdAt: new Date().toISOString(),
};

export function useAssistant(matchId?: string) {
  const [messages, setMessages] = useState<AssistantMessage[]>([INITIAL_WELCOME]);
  const [suggestions, setSuggestions] = useState<string[]>([
    'Summarize the current chase equation',
    'What is the best death-overs bowling plan?',
    'Explain how DRS umpire call works',
  ]);
  const [loading, setLoading] = useState(false);

  const ask = useCallback(
    async (question: string) => {
      const trimmed = question.trim();
      if (!trimmed) return;

      const userMsg: AssistantMessage = {
        id: `user-${Date.now()}`,
        role: 'user',
        content: trimmed,
        createdAt: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, userMsg]);
      setLoading(true);

      try {
        const res = await assistantService.ask(trimmed, matchId);
        const reply: AssistantMessage = {
          id: `assistant-${Date.now()}`,
          role: 'assistant',
          content: res.answer,
          source: res.source,
          createdAt: res.createdAt,
        };
        setMessages((prev) => [...prev, reply]);
        if (res.suggestions.length > 0) {
          setSuggestions(res.suggestions);
        }
      } catch (err) {
        setMessages((prev) => [
          ...prev,
          {
            id: `err-${Date.now()}`,
            role: 'assistant',
            source: 'guardrail',
            content: err instanceof Error ? err.message : 'Unable to reach AI assistant right now.',
            createdAt: new Date().toISOString(),
          },
        ]);
      } finally {
        setLoading(false);
      }
    },
    [matchId],
  );

  return { messages, suggestions, loading, ask };
}
