import type { PlayerBattingStats } from '@crickpulse/shared';
import { formatRate } from '../../utils/formatters.ts';
import { Card } from '../common/Card.tsx';

export function BatsmanTable({ batters }: { batters: PlayerBattingStats[] }) {
  return (
    <Card className="overflow-hidden p-0">
      <div className="border-b border-slate-800 px-5 py-3">
        <h3 className="text-sm font-semibold text-white">Batting Scorecard</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-950/60 text-slate-400">
            <tr>
              <th className="px-5 py-2.5 font-medium">Batter</th>
              <th className="px-3 py-2.5 text-right font-medium">R</th>
              <th className="px-3 py-2.5 text-right font-medium">B</th>
              <th className="px-3 py-2.5 text-right font-medium">4s</th>
              <th className="px-3 py-2.5 text-right font-medium">6s</th>
              <th className="px-5 py-2.5 text-right font-medium">SR</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/70">
            {batters.map((batter) => (
              <tr key={batter.playerId} className="hover:bg-slate-800/30">
                <td className="px-5 py-2.5">
                  <p className="font-semibold text-slate-100">
                    {batter.name}
                    {batter.isOnStrike && !batter.isOut && (
                      <span className="ml-1 text-emerald-400">*</span>
                    )}
                  </p>
                  <p className="text-[11px] text-slate-500">
                    {batter.isOut ? (batter.dismissalText ?? 'out') : 'not out'}
                  </p>
                </td>
                <td className="px-3 py-2.5 text-right font-mono font-bold text-white">
                  {batter.runs}
                </td>
                <td className="px-3 py-2.5 text-right font-mono text-slate-300">{batter.balls}</td>
                <td className="px-3 py-2.5 text-right font-mono text-slate-300">{batter.fours}</td>
                <td className="px-3 py-2.5 text-right font-mono text-slate-300">{batter.sixes}</td>
                <td className="px-5 py-2.5 text-right font-mono text-slate-300">
                  {formatRate(batter.strikeRate)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
