import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { ROUTES } from '../constants/routes.constants.ts';
import { useMatchLive } from '../hooks/useMatchLive.ts';
import { Spinner } from '../components/common/Spinner.tsx';
import { ErrorBanner } from '../components/common/ErrorBanner.tsx';
import { LiveScoreBanner } from '../components/scoreboard/LiveScoreBanner.tsx';
import { BatsmanTable } from '../components/scoreboard/BatsmanTable.tsx';
import { BowlerTable } from '../components/scoreboard/BowlerTable.tsx';
import { CommentaryFeed } from '../components/commentary/CommentaryFeed.tsx';
import { PredictionPanel } from '../components/predictions/PredictionPanel.tsx';
import { MatchChatPanel } from '../components/chat/MatchChatPanel.tsx';

export function MatchCenterPage() {
  const { matchId } = useParams<{ matchId: string }>();
  const { match, commentary, loading, simulating, error, simulateBalls } = useMatchLive(matchId);

  if (loading) {
    return <Spinner label="Connecting to Match Center..." />;
  }

  if (error || !match) {
    return (
      <div className="space-y-4">
        <Link
          to={ROUTES.HOME}
          className="inline-flex items-center gap-1.5 text-sm text-emerald-400 hover:underline"
        >
          <ArrowLeft className="h-4 w-4" /> Back to matches
        </Link>
        <ErrorBanner message={error ?? 'Match not found'} />
      </div>
    );
  }

  const activeInnings = match.innings[match.currentInnings - 1];

  return (
    <div className="space-y-6">
      <Link
        to={ROUTES.HOME}
        className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-emerald-300"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> All Matches
      </Link>

      <LiveScoreBanner
        match={match}
        simulating={simulating}
        onSimulate={(count) => void simulateBalls(count)}
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          {activeInnings && (
            <>
              <BatsmanTable batters={activeInnings.batters} />
              <BowlerTable bowlers={activeInnings.bowlers} />
            </>
          )}
          <CommentaryFeed events={commentary} />
        </div>

        <div className="space-y-6">
          <PredictionPanel match={match} />
          <MatchChatPanel matchId={match.id} />
        </div>
      </div>
    </div>
  );
}
