import { RefreshCw } from 'lucide-react';
import { useLeaderboard } from '../hooks/useLeaderboard.ts';
import { Button } from '../components/common/Button.tsx';
import { Spinner } from '../components/common/Spinner.tsx';
import { ErrorBanner } from '../components/common/ErrorBanner.tsx';
import { LeaderboardTable } from '../components/leaderboard/LeaderboardTable.tsx';

export function LeaderboardPage() {
  const { entries, loading, error, refresh } = useLeaderboard(25);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">Global Leaderboard</h1>
          <p className="mt-1 text-sm text-slate-400">
            Top cricket predictors ranked by total points and accuracy.
          </p>
        </div>
        <Button variant="secondary" size="sm" onClick={() => void refresh()}>
          <RefreshCw className="h-3.5 w-3.5" />
          Refresh
        </Button>
      </div>

      {error && <ErrorBanner message={error} />}
      {loading ? <Spinner label="Fetching standings..." /> : <LeaderboardTable entries={entries} />}
    </div>
  );
}
