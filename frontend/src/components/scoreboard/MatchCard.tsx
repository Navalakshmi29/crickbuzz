import { Link } from 'react-router-dom';
import { ChevronRight, MapPin } from 'lucide-react';
import type { MatchSummary } from '@crickpulse/shared';
import { ROUTES } from '../../constants/routes.constants.ts';
import { formatScore } from '../../utils/formatters.ts';
import { Badge } from '../common/Badge.tsx';

export function MatchCard({ match }: { match: MatchSummary }) {
  const first = match.innings.find((i) => i.inningsNumber === 1);
  const second = match.innings.find((i) => i.inningsNumber === 2);

  const teamAScore =
    first?.battingTeamCode === match.teamA.code
      ? first
      : second?.battingTeamCode === match.teamA.code
        ? second
        : undefined;
  const teamBScore =
    first?.battingTeamCode === match.teamB.code
      ? first
      : second?.battingTeamCode === match.teamB.code
        ? second
        : undefined;

  const statusTone =
    match.status === 'live'
      ? 'red'
      : match.status === 'innings_break'
        ? 'amber'
        : match.status === 'completed'
          ? 'emerald'
          : 'sky';

  return (
    <Link
      to={ROUTES.MATCH_CENTER(match.id)}
      className="group block rounded-2xl border border-slate-800 bg-slate-900/90 p-5 transition-all hover:border-emerald-500/50 hover:bg-slate-900"
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-xs font-medium text-slate-400">{match.seriesName}</p>
          <p className="mt-0.5 flex items-center gap-1 text-[11px] text-slate-500">
            <MapPin className="h-3 w-3" />
            {match.venue}
          </p>
        </div>
        <Badge tone={statusTone}>
          {match.status === 'live' && (
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-400" />
          )}
          {match.status.replace('_', ' ')}
        </Badge>
      </div>

      <div className="mt-4 space-y-2.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span
              className="flex h-7 w-7 items-center justify-center rounded-full text-[10px] font-bold text-white"
              style={{ backgroundColor: match.teamA.color }}
            >
              {match.teamA.shortName}
            </span>
            <span className="text-sm font-semibold text-white">{match.teamA.name}</span>
          </div>
          <span className="font-mono text-sm font-semibold text-slate-100">
            {formatScore(teamAScore)}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span
              className="flex h-7 w-7 items-center justify-center rounded-full text-[10px] font-bold text-white"
              style={{ backgroundColor: match.teamB.color }}
            >
              {match.teamB.shortName}
            </span>
            <span className="text-sm font-semibold text-white">{match.teamB.name}</span>
          </div>
          <span className="font-mono text-sm font-semibold text-slate-100">
            {formatScore(teamBScore)}
          </span>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-slate-800 pt-3">
        <p className="truncate text-xs font-medium text-emerald-400">{match.statusNote}</p>
        <span className="inline-flex shrink-0 items-center text-xs font-medium text-slate-400 group-hover:text-emerald-300">
          Match Center
          <ChevronRight className="h-4 w-4" />
        </span>
      </div>
    </Link>
  );
}
