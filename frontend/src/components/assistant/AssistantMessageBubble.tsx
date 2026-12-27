import type { AssistantMessage } from '@crickpulse/shared';
import { cn } from '../../utils/cn.ts';

export function AssistantMessageBubble({ message }: { message: AssistantMessage }) {
  const isUser = message.role === 'user';

  return (
    <div className={cn('flex', isUser ? 'justify-end' : 'justify-start')}>
      <div
        className={cn(
          'max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed',
          isUser
            ? 'bg-emerald-600 text-white'
            : 'border border-slate-800 bg-slate-950/90 text-slate-200',
        )}
      >
        <p>{message.content}</p>
        {!isUser && message.source && (
          <p className="mt-1.5 text-[10px] uppercase tracking-wider text-slate-500">
            source: {message.source}
          </p>
        )}
      </div>
    </div>
  );
}
