import type { PredictionRecord } from '@crickpulse/shared';
import { formatTime, humanizePredictionSelection } from '../../utils/formatters.ts';
import { Badge } from '../common/Badge.tsx';
import { Card } from '../common/Card.tsx';
import { EmptyState } from '../common/EmptyState.tsx';

export function PredictionHistory({ predictions }: { predictions: PredictionRecord[] }) {
  if (predictions.length === 0) {
    return (
      <EmptyState
        title="No predictions yet"
        description="Open any live match center and place your first next-ball or over prediction."
      />
    );
  }

  return (
    <Card className="overflow-hidden p-0">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-950/60 text-slate-400">
            <tr>
              <th className="px-5 py-3 font-medium">Market</th>
              <th className="px-4 py-3 font-medium">Pick</th>
              <th className="px-4 py-3 text-right font-medium">Stake</th>
              <th className="px-4 py-3 text-right font-medium">Reward</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-5 py-3 text-right font-medium">Time</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/70">
            {predictions.map((item) => (
              <tr key={item.id} className="hover:bg-slate-800/30">
                <td className="px-5 py-3 font-medium capitalize text-slate-200">
                  {item.type.replace('_', ' ')}
                </td>
                <td className="px-4 py-3 font-semibold text-white">
                  {humanizePredictionSelection(item.selection)}
                </td>
                <td className="px-4 py-3 text-right font-mono text-slate-300">
                  {item.stakePoints}
                </td>
                <td className="px-4 py-3 text-right font-mono font-bold text-emerald-400">
                  {item.status === 'won'
                    ? `+${item.rewardPoints}`
                    : item.status === 'lost'
                      ? '0'
                      : '—'}
                </td>
                <td className="px-4 py-3">
                  <Badge
                    tone={
                      item.status === 'won' ? 'emerald' : item.status === 'lost' ? 'red' : 'amber'
                    }
                  >
                    {item.status}
                  </Badge>
                </td>
                <td className="px-5 py-3 text-right text-slate-500">
                  {formatTime(item.createdAt)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
