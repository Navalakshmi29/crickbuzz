import { useState, type FormEvent } from 'react';
import { MessageSquare, Send } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth.ts';
import { useChat } from '../../hooks/useChat.ts';
import { useToast } from '../../context/ToastContext.tsx';
import { Button } from '../common/Button.tsx';
import { Card } from '../common/Card.tsx';
import { ChatMessageItem } from './ChatMessageItem.tsx';

export function MatchChatPanel({ matchId }: { matchId: string }) {
  const { isAuthenticated } = useAuth();
  const { messages, loading, sendMessage } = useChat(matchId);
  const { pushToast } = useToast();
  const [text, setText] = useState('');
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    setSending(true);
    try {
      await sendMessage(text.trim());
      setText('');
    } catch (err) {
      pushToast('Chat error', err instanceof Error ? err.message : undefined, 'error');
    } finally {
      setSending(false);
    }
  };

  return (
    <Card className="flex h-[420px] flex-col">
      <div className="mb-3 flex items-center gap-2">
        <MessageSquare className="h-4 w-4 text-emerald-400" />
        <h3 className="text-sm font-semibold text-white">Live Fan Chat</h3>
      </div>

      <div className="cp-scrollbar flex-1 space-y-2 overflow-y-auto pr-1">
        {loading ? (
          <p className="py-8 text-center text-xs text-slate-500">Loading chat...</p>
        ) : messages.length === 0 ? (
          <p className="py-8 text-center text-xs text-slate-500">
            No messages yet. Kick off the match conversation!
          </p>
        ) : (
          messages.map((msg) => <ChatMessageItem key={msg.id} message={msg} />)
        )}
      </div>

      <form onSubmit={(e) => void handleSubmit(e)} className="mt-3 flex gap-2">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          disabled={!isAuthenticated || sending}
          placeholder={isAuthenticated ? 'Share your reaction...' : 'Sign in to chat'}
          className="flex-1 rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-slate-100 placeholder-slate-500 focus:border-emerald-500 focus:outline-none disabled:opacity-50"
        />
        <Button type="submit" size="sm" disabled={!isAuthenticated || sending || !text.trim()}>
          <Send className="h-3.5 w-3.5" />
        </Button>
      </form>
    </Card>
  );
}
