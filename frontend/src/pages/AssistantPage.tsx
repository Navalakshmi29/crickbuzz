import { useState } from 'react';
import { useMatches } from '../hooks/useMatches.ts';
import { CricketAssistantPanel } from '../components/assistant/CricketAssistantPanel.tsx';

export function AssistantPage() {
  const { matches } = useMatches();
  const [selectedMatchId, setSelectedMatchId] = useState<string>('');

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">AI Cricket Analyst</h1>
          <p className="mt-1 text-sm text-slate-400">
            Powered by Gemini with strict cricket domain guardrails and live match grounding.
          </p>
        </div>

        <select
          value={selectedMatchId}
          onChange={(e) => setSelectedMatchId(e.target.value)}
          className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-slate-200 focus:border-emerald-500 focus:outline-none"
        >
          <option value="">General Cricket Mode</option>
          {matches.map((match) => (
            <option key={match.id} value={match.id}>
              {match.teamA.code} vs {match.teamB.code} ({match.format})
            </option>
          ))}
        </select>
      </div>

      <CricketAssistantPanel matchId={selectedMatchId || undefined} />
    </div>
  );
}
