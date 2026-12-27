import type { BallEvent } from '@crickpulse/shared';
import { Card } from '../common/Card.tsx';
import { EmptyState } from '../common/EmptyState.tsx';
import { CommentaryItem } from './CommentaryItem.tsx';

export function CommentaryFeed({ events }: { events: BallEvent[] }) {
  return (
    <Card>
      <div className="mb-2 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-white">Ball-by-Ball Commentary</h3>
        <span className="text-xs text-slate-500">{events.length} deliveries</span>
      </div>
      {events.length === 0 ? (
        <EmptyState
          title="Waiting for first ball"
          description="Commentary will stream live as soon as the match simulator bowls a delivery."
        />
      ) : (
        <div className="cp-scrollbar max-h-[420px] overflow-y-auto pr-1">
          {events.map((event) => (
            <CommentaryItem key={event.id} event={event} />
          ))}
        </div>
      )}
    </Card>
  );
}
