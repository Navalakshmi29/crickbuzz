import { useCallback, useEffect, useState } from 'react';
import { SOCKET_EVENTS, type ChatMessage } from '@crickpulse/shared';
import { chatService } from '../services/chat.service.ts';
import { useSocket } from './useSocket.ts';

export function useChat(matchId: string) {
  const { socket } = useSocket();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    chatService
      .listByMatch(matchId)
      .then((data) => {
        if (active) setMessages(data);
      })
      .catch((err) => {
        if (active) setError(err instanceof Error ? err.message : 'Unable to load chat');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [matchId]);

  useEffect(() => {
    if (!socket) return;
    const handleChatMessage = (msg: ChatMessage) => {
      if (msg.matchId !== matchId) return;
      setMessages((prev) => (prev.some((m) => m.id === msg.id) ? prev : [...prev, msg]));
    };
    socket.on(SOCKET_EVENTS.CHAT_MESSAGE, handleChatMessage);
    return () => {
      socket.off(SOCKET_EVENTS.CHAT_MESSAGE, handleChatMessage);
    };
  }, [socket, matchId]);

  const sendMessage = useCallback(
    async (text: string) => {
      const saved = await chatService.send(matchId, text);
      setMessages((prev) => (prev.some((m) => m.id === saved.id) ? prev : [...prev, saved]));
    },
    [matchId],
  );

  return { messages, loading, error, sendMessage };
}
