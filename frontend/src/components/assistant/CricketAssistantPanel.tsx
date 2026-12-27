import { useState, type FormEvent } from 'react';
import { Send, Sparkles } from 'lucide-react';
import { useAssistant } from '../../hooks/useAssistant.ts';
import { Button } from '../common/Button.tsx';
import { Card } from '../common/Card.tsx';
import { AssistantMessageBubble } from './AssistantMessageBubble.tsx';

export function CricketAssistantPanel({ matchId }: { matchId?: string }) {
  const { messages, suggestions, loading, ask } = useAssistant(matchId);
  const [question, setQuestion] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!question.trim() || loading) return;
    const prompt = question;
    setQuestion('');
    await ask(prompt);
  };

  return (
    <Card className="flex h-[540px] flex-col">
      <div className="mb-3 flex items-center gap-2 border-b border-slate-800 pb-3">
        <Sparkles className="h-4 w-4 text-emerald-400" />
        <h3 className="text-sm font-semibold text-white">CrickPulse AI Analyst</h3>
        <span className="ml-auto text-[11px] text-slate-500">Gemini + Cricket Guardrails</span>
      </div>

      <div className="cp-scrollbar flex-1 space-y-3 overflow-y-auto pr-1">
        {messages.map((msg) => (
          <AssistantMessageBubble key={msg.id} message={msg} />
        ))}
        {loading && <p className="text-xs italic text-slate-400">Analyzing match data...</p>}
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {suggestions.map((suggestion) => (
          <button
            key={suggestion}
            type="button"
            disabled={loading}
            onClick={() => void ask(suggestion)}
            className="rounded-full border border-slate-700 bg-slate-950 px-3 py-1 text-[11px] text-slate-300 transition-colors hover:border-emerald-500/60 hover:text-emerald-300"
          >
            {suggestion}
          </button>
        ))}
      </div>

      <form onSubmit={(e) => void handleSubmit(e)} className="mt-3 flex gap-2">
        <input
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          disabled={loading}
          placeholder="Ask about tactics, chase math, or cricket rules..."
          className="flex-1 rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:border-emerald-500 focus:outline-none"
        />
        <Button type="submit" disabled={loading || !question.trim()}>
          <Send className="h-4 w-4" />
        </Button>
      </form>
    </Card>
  );
}
