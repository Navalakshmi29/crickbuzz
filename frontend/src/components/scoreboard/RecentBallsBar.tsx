import { cn } from '../../utils/cn.ts';
import { getBallBadgeTone } from '../../utils/formatters.ts';

export function RecentBallsBar({ balls }: { balls: string[] }) {
  if (balls.length === 0) {
    return null;
  }

  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <span className="mr-1 text-xs font-medium uppercase tracking-wide text-slate-400">
        Recent
      </span>
      {balls.slice(-12).map((token, idx) => (
        <span
          key={`${token}-${idx}`}
          className={cn(
            'inline-flex h-7 min-w-7 items-center justify-center rounded-full border px-1.5 text-xs font-bold',
            getBallBadgeTone(token),
          )}
        >
          {token}
        </span>
      ))}
    </div>
  );
}
