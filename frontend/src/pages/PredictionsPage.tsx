import { useAuth } from '../hooks/useAuth.ts';
import { usePredictions } from '../hooks/usePredictions.ts';
import { Card } from '../components/common/Card.tsx';
import { Spinner } from '../components/common/Spinner.tsx';
import { ErrorBanner } from '../components/common/ErrorBanner.tsx';
import { PredictionHistory } from '../components/predictions/PredictionHistory.tsx';

export function PredictionsPage() {
  const { user } = useAuth();
  const { predictions, loading, error } = usePredictions();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">My Predictions</h1>
          <p className="mt-1 text-sm text-slate-400">
            Track live next-ball, over runs, and match winner picks settled automatically.
          </p>
        </div>

        {user && (
          <Card className="flex items-center gap-6 px-5 py-3">
            <div>
              <p className="text-[11px] uppercase text-slate-500">Balance</p>
              <p className="font-mono text-lg font-bold text-emerald-400">{user.points} pts</p>
            </div>
            <div>
              <p className="text-[11px] uppercase text-slate-500">Won</p>
              <p className="font-mono text-lg font-bold text-white">
                {user.predictionsCorrect}/{user.predictionsTotal}
              </p>
            </div>
            <div>
              <p className="text-[11px] uppercase text-slate-500">Streak</p>
              <p className="font-mono text-lg font-bold text-amber-300">{user.currentStreak}</p>
            </div>
          </Card>
        )}
      </div>

      {error && <ErrorBanner message={error} />}
      {loading ? (
        <Spinner label="Loading your predictions..." />
      ) : (
        <PredictionHistory predictions={predictions} />
      )}
    </div>
  );
}
