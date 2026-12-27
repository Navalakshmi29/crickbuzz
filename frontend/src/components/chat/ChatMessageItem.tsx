import type { ChatMessage } from '@crickpulse/shared';
import { formatTime } from '../../utils/formatters.ts';

export function ChatMessageItem({ message }: { message: ChatMessage }) {
  return (
    <div className="rounded-xl border border-slate-800/80 bg-slate-950/60 px-3 py-2">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-semibold text-emerald-400">{message.username}</span>
        <span className="text-[10px] text-slate-500">{formatTime(message.createdAt)}</span>
      </div>
      <p className="mt-1 text-xs leading-relaxed text-slate-200">{message.message}</p>
    </div>
  );
}
