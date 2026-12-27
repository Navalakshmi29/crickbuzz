import type { BallEvent } from '@crickpulse/shared';
import { cn } from '../../utils/cn.ts';
import { getBallBadgeTone } from '../../utils/formatters.ts';

function getBallToken(event: BallEvent): string {
  if (event.isWicket) return 'W';
  if (event.extraType === 'wide') return 'Wd';
  if (event.extraType === 'no_ball') return 'Nb';
  return String(event.runsOffBat);
}

export function CommentaryItem({ event }: { event: BallEvent }) {
  const token = getBallToken(event);

  return (
    <div className="flex items-start gap-3 border-b border-slate-800/70 py-3 last:border-b-0">
      <div className="w-12 shrink-0 pt-0.5 text-right font-mono text-xs font-semibold text-slate-400">
        {event.overLabel}
      </div>
      <span
        className={cn(
          'inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-xs font-bold',
          getBallBadgeTone(token),
        )}
      >
        {token}
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-sm leading-relaxed text-slate-200">{event.commentaryText}</p>
        <p className="mt-0.5 text-[11px] text-slate-500">
          {event.bowlerName} to {event.batterName}
        </p>
      </div>
    </div>
  );
}
