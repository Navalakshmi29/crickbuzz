import type { MatchSummary } from '@crickpulse/shared';
import { MapPin } from 'lucide-react';
import { formatRate } from '../../utils/formatters.ts';
import { Badge } from '../common/Badge.tsx';
import { Card } from '../common/Card.tsx';
import { RecentBallsBar } from './RecentBallsBar.tsx';
import { SimulatorControls } from './SimulatorControls.tsx';

interface LiveScoreBannerProps {
  match: MatchSummary;
  simulating: boolean;
  onSimulate: (count: number) => void;
}

export function LiveScoreBanner({ match, simulating, onSimulate }: LiveScoreBannerProps) {
  const active = match.innings[match.currentInnings - 1];
  const canSimulate = match.status === 'live' || match.status === 'innings_break';

  return (
    <Card className="border-emerald-500/20 bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950/40">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone={match.status === 'live' ? 'red' : 'emerald'}>
              {match.status === 'live' && (
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-400" />
              )}
              {match.status.replace('_', ' ')}
            </Badge>
            <Badge tone="slate">{match.format}</Badge>
            <span className="text-xs text-slate-400">{match.seriesName}</span>
          </div>

          <h1 className="mt-3 text-2xl font-bold tracking-tight text-white">
            {match.teamA.name} vs {match.teamB.name}
          </h1>
          <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-400">
            <MapPin className="h-3.5 w-3.5" />
            {match.venue} · {match.tossSummary}
          </p>
        </div>

        {canSimulate && (
          <SimulatorControls
            disabled={!canSimulate}
            simulating={simulating}
            onSimulate={onSimulate}
          />
        )}
      </div>

      {active && (
        <div className="mt-6 flex flex-wrap items-end justify-between gap-4 border-t border-slate-800 pt-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
              {active.battingTeamCode} Innings {active.inningsNumber}
            </p>
            <div className="mt-1 flex items-baseline gap-3">
              <span className="font-mono text-4xl font-extrabold text-white">
                {active.runs}/{active.wickets}
              </span>
              <span className="font-mono text-lg text-slate-400">({active.overs} ov)</span>
            </div>
            <p className="mt-1 text-sm font-medium text-emerald-400">{match.statusNote}</p>
          </div>

          <div className="flex gap-6">
            <div>
              <p className="text-[11px] uppercase tracking-wide text-slate-500">CRR</p>
              <p className="font-mono text-lg font-bold text-slate-100">
                {formatRate(active.runRate)}
              </p>
            </div>
            {active.target !== undefined && (
              <div>
                <p className="text-[11px] uppercase tracking-wide text-slate-500">Target</p>
                <p className="font-mono text-lg font-bold text-slate-100">{active.target}</p>
              </div>
            )}
            {active.requiredRunRate !== undefined && (
              <div>
                <p className="text-[11px] uppercase tracking-wide text-slate-500">RRR</p>
                <p className="font-mono text-lg font-bold text-amber-300">
                  {formatRate(active.requiredRunRate)}
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {active && active.recentBalls.length > 0 && (
        <div className="mt-4">
          <RecentBallsBar balls={active.recentBalls} />
        </div>
      )}
    </Card>
  );
}
