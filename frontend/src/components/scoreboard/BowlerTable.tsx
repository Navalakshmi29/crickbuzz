import type { PlayerBowlingStats } from '@crickpulse/shared';
import { formatRate } from '../../utils/formatters.ts';
import { Card } from '../common/Card.tsx';

export function BowlerTable({ bowlers }: { bowlers: PlayerBowlingStats[] }) {
  return (
    <Card className="overflow-hidden p-0">
      <div className="border-b border-slate-800 px-5 py-3">
        <h3 className="text-sm font-semibold text-white">Bowling Figures</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-950/60 text-slate-400">
            <tr>
              <th className="px-5 py-2.5 font-medium">Bowler</th>
              <th className="px-3 py-2.5 text-right font-medium">O</th>
              <th className="px-3 py-2.5 text-right font-medium">M</th>
              <th className="px-3 py-2.5 text-right font-medium">R</th>
              <th className="px-3 py-2.5 text-right font-medium">W</th>
              <th className="px-5 py-2.5 text-right font-medium">ECON</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/70">
            {bowlers.map((bowler) => (
              <tr key={bowler.playerId} className="hover:bg-slate-800/30">
                <td className="px-5 py-2.5 font-semibold text-slate-100">
                  {bowler.name}
                  {bowler.isActiveBowler && <span className="ml-1 text-emerald-400">*</span>}
                </td>
                <td className="px-3 py-2.5 text-right font-mono text-slate-300">{bowler.overs}</td>
                <td className="px-3 py-2.5 text-right font-mono text-slate-300">
                  {bowler.maidens}
                </td>
                <td className="px-3 py-2.5 text-right font-mono text-slate-300">
                  {bowler.runsConceded}
                </td>
                <td className="px-3 py-2.5 text-right font-mono font-bold text-white">
                  {bowler.wickets}
                </td>
                <td className="px-5 py-2.5 text-right font-mono text-slate-300">
                  {formatRate(bowler.economy)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
