import { useState } from 'react';
import type { MatchFormat } from '@crickpulse/shared';
import { useMatches } from '../hooks/useMatches.ts';
import { MatchCard } from '../components/scoreboard/MatchCard.tsx';
import { Spinner } from '../components/common/Spinner.tsx';
import { ErrorBanner } from '../components/common/ErrorBanner.tsx';
import { EmptyState } from '../components/common/EmptyState.tsx';
import { cn } from '../utils/cn.ts';

const FORMAT_TABS: Array<{ label: string; value?: MatchFormat }> = [
  { label: 'All Formats' },
  { label: 'T20', value: 'T20' },
  { label: 'ODI', value: 'ODI' },
  { label: 'TEST', value: 'TEST' },
];

export function HomePage() {
  const [format, setFormat] = useState<MatchFormat | undefined>(undefined);
  const { matches, loading, error } = useMatches({ format });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">
            Live &amp; Upcoming Matches
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Real-time scores streamed via WebSockets with live ball-by-ball simulation.
          </p>
        </div>

        <div className="flex gap-1.5 rounded-xl border border-slate-800 bg-slate-900 p-1">
          {FORMAT_TABS.map((tab) => (
            <button
              key={tab.label}
              type="button"
              onClick={() => setFormat(tab.value)}
              className={cn(
                'rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors',
                format === tab.value
                  ? 'bg-emerald-600 text-white'
                  : 'text-slate-400 hover:text-white',
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {error && <ErrorBanner message={error} />}
      {loading ? (
        <Spinner label="Loading live fixtures..." />
      ) : matches.length === 0 ? (
        <EmptyState
          title="No matches found"
          description="Try switching format filters to see active or upcoming fixtures."
        />
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {matches.map((match) => (
            <MatchCard key={match.id} match={match} />
          ))}
        </div>
      )}
    </div>
  );
}
