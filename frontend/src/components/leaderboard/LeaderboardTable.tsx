import { Trophy } from 'lucide-react';
import type { LeaderboardEntry } from '@crickpulse/shared';
import { Card } from '../common/Card.tsx';
import { EmptyState } from '../common/EmptyState.tsx';
import { Badge } from '../common/Badge.tsx';

export function LeaderboardTable({ entries }: { entries: LeaderboardEntry[] }) {
  if (entries.length === 0) {
    return (
      <EmptyState
        title="Leaderboard is warming up"
        description="Register an account and place predictions to claim the #1 spot."
      />
    );
  }

  return (
    <Card className="overflow-hidden p-0">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-950/60 text-xs uppercase tracking-wide text-slate-400">
            <tr>
              <th className="px-5 py-3 font-medium">Rank</th>
              <th className="px-4 py-3 font-medium">Predictor</th>
              <th className="px-4 py-3 text-right font-medium">Points</th>
              <th className="px-4 py-3 text-right font-medium">Accuracy</th>
              <th className="px-4 py-3 text-right font-medium">Streak</th>
              <th className="px-5 py-3 text-right font-medium">Team</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/70">
            {entries.map((entry) => (
              <tr key={entry.userId} className="hover:bg-slate-800/30">
                <td className="px-5 py-3.5 font-mono font-bold text-slate-300">
                  {entry.rank === 1 ? (
                    <span className="inline-flex items-center gap-1 text-amber-400">
                      <Trophy className="h-4 w-4" />1
                    </span>
                  ) : (
                    `#${entry.rank}`
                  )}
                </td>
                <td className="px-4 py-3.5 font-semibold text-white">{entry.username}</td>
                <td className="px-4 py-3.5 text-right font-mono font-bold text-emerald-400">
                  {entry.points}
                </td>
                <td className="px-4 py-3.5 text-right font-mono text-slate-300">
                  {entry.accuracyPercent}%
                </td>
                <td className="px-4 py-3.5 text-right font-mono text-slate-300">
                  {entry.currentStreak}
                </td>
                <td className="px-5 py-3.5 text-right">
                  {entry.favoriteTeam ? (
                    <Badge tone="sky">{entry.favoriteTeam}</Badge>
                  ) : (
                    <span className="text-xs text-slate-500">—</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
