import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Target } from 'lucide-react';
import { PREDICTION_OPTIONS, type MatchSummary, type PredictionType } from '@crickpulse/shared';
import { ROUTES } from '../../constants/routes.constants.ts';
import { useAuth } from '../../hooks/useAuth.ts';
import { usePredictions } from '../../hooks/usePredictions.ts';
import { useToast } from '../../context/ToastContext.tsx';
import { humanizePredictionSelection } from '../../utils/formatters.ts';
import { Button } from '../common/Button.tsx';
import { Card } from '../common/Card.tsx';
import { cn } from '../../utils/cn.ts';

export function PredictionPanel({ match }: { match: MatchSummary }) {
  const { isAuthenticated, user } = useAuth();
  const { placePrediction } = usePredictions();
  const { pushToast } = useToast();
  const [type, setType] = useState<PredictionType>('next_ball');
  const [selection, setSelection] = useState<string>('1');
  const [stake, setStake] = useState<number>(50);
  const [submitting, setSubmitting] = useState(false);

  const options =
    type === 'next_ball'
      ? [...PREDICTION_OPTIONS.next_ball]
      : type === 'over_runs'
        ? [...PREDICTION_OPTIONS.over_runs]
        : [match.teamA.code, match.teamB.code];

  const handleTypeChange = (nextType: PredictionType) => {
    setType(nextType);
    if (nextType === 'next_ball') setSelection('1');
    else if (nextType === 'over_runs') setSelection('6_to_10');
    else setSelection(match.teamA.code);
  };

  const handleSubmit = async () => {
    if (!isAuthenticated) return;
    setSubmitting(true);
    try {
      await placePrediction({
        matchId: match.id,
        type,
        selection,
        stakePoints: stake,
      });
      pushToast(
        'Prediction placed',
        `${stake} pts on ${humanizePredictionSelection(selection)}`,
        'success',
      );
    } catch (err) {
      pushToast(
        'Could not place prediction',
        err instanceof Error ? err.message : undefined,
        'error',
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Card>
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Target className="h-4 w-4 text-emerald-400" />
          <h3 className="text-sm font-semibold text-white">Live Match Predictions</h3>
        </div>
        {user && <span className="text-xs font-semibold text-emerald-400">{user.points} pts</span>}
      </div>

      {!isAuthenticated ? (
        <div className="mt-4 rounded-xl border border-slate-800 bg-slate-950/60 p-4 text-center">
          <p className="text-xs text-slate-400">
            Sign in to make live next-ball and match winner predictions with virtual points.
          </p>
          <Link to={ROUTES.LOGIN} className="mt-3 inline-block">
            <Button size="sm">Sign In to Predict</Button>
          </Link>
        </div>
      ) : (
        <div className="mt-4 space-y-4">
          <div className="grid grid-cols-3 gap-1.5 rounded-lg bg-slate-950 p-1">
            {(
              [
                ['next_ball', 'Next Ball'],
                ['over_runs', 'Over Runs'],
                ['match_winner', 'Winner'],
              ] as const
            ).map(([value, label]) => (
              <button
                key={value}
                type="button"
                onClick={() => handleTypeChange(value)}
                className={cn(
                  'rounded-md py-1.5 text-xs font-medium transition-colors',
                  type === value ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-white',
                )}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-2">
            {options.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setSelection(option)}
                className={cn(
                  'rounded-lg border px-2.5 py-2 text-xs font-semibold transition-colors',
                  selection === option
                    ? 'border-emerald-500 bg-emerald-500/15 text-emerald-300'
                    : 'border-slate-700 bg-slate-950/50 text-slate-300 hover:border-slate-600',
                )}
              >
                {humanizePredictionSelection(option)}
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between gap-2">
            <span className="text-xs text-slate-400">Stake (pts)</span>
            <div className="flex gap-1.5">
              {[25, 50, 100, 200].map((amount) => (
                <button
                  key={amount}
                  type="button"
                  onClick={() => setStake(amount)}
                  className={cn(
                    'rounded-md border px-2.5 py-1 text-xs font-mono font-semibold',
                    stake === amount
                      ? 'border-emerald-500 bg-emerald-600/20 text-emerald-300'
                      : 'border-slate-700 text-slate-400 hover:text-white',
                  )}
                >
                  {amount}
                </button>
              ))}
            </div>
          </div>

          <Button
            className="w-full"
            disabled={submitting || match.status === 'completed'}
            onClick={() => void handleSubmit()}
          >
            {match.status === 'completed'
              ? 'Match Completed'
              : submitting
                ? 'Placing...'
                : `Lock Prediction (${stake} pts)`}
          </Button>
        </div>
      )}
    </Card>
  );
}
