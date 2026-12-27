import { useCallback, useEffect, useState } from 'react';
import {
  SOCKET_EVENTS,
  type BallEvent,
  type MatchSummary,
  type MatchUpdatePayload,
  type PredictionResolvedPayload,
} from '@crickpulse/shared';
import { matchService } from '../services/match.service.ts';
import { matchStore } from '../store/matchStore.ts';
import { useSocket } from './useSocket.ts';
import { useToast } from '../context/ToastContext.tsx';
import { useAuth } from './useAuth.ts';

export function useMatchLive(matchId?: string) {
  const { socket } = useSocket();
  const { pushToast } = useToast();
  const { user, refreshUser } = useAuth();
  const [match, setMatch] = useState<MatchSummary | null>(null);
  const [commentary, setCommentary] = useState<BallEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [simulating, setSimulating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    if (!matchId) return;
    setLoading(true);
    setError(null);
    try {
      const detail = await matchService.getDetail(matchId);
      setMatch(detail.match);
      setCommentary(detail.commentary);
      matchStore.upsertMatch(detail.match);
      matchStore.setSelectedMatch(detail.match.id);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load match details');
    } finally {
      setLoading(false);
    }
  }, [matchId]);

  useEffect(() => {
    void load();
  }, [load]);

  useEffect(() => {
    if (!socket || !matchId) return;

    socket.emit(SOCKET_EVENTS.MATCH_JOIN, matchId);

    const handleState = (incoming: MatchSummary) => {
      if (incoming.id !== matchId) return;
      setMatch(incoming);
      matchStore.upsertMatch(incoming);
    };

    const handleUpdate = (payload: MatchUpdatePayload) => {
      if (payload.match.id !== matchId) return;
      setMatch(payload.match);
      matchStore.upsertMatch(payload.match);
      if (payload.ballEvent) {
        setCommentary((prev) => {
          if (prev.some((item) => item.id === payload.ballEvent?.id)) return prev;
          return [payload.ballEvent!, ...prev].slice(0, 60);
        });
      }
    };

    const handlePredictionResolved = (payload: PredictionResolvedPayload) => {
      if (payload.matchId !== matchId || !user) return;
      const mine = payload.resolved.filter((item) => item.userId === user.id);
      if (mine.length === 0) return;

      void refreshUser();
      mine.forEach((item) => {
        pushToast(
          item.status === 'won' ? 'Prediction Won!' : 'Prediction Settled',
          item.status === 'won'
            ? `Earned +${item.rewardPoints} points (${item.selection})`
            : `Outcome was ${item.resolvedOutcome}`,
          item.status === 'won' ? 'success' : 'info',
        );
      });
    };

    socket.on(SOCKET_EVENTS.MATCH_STATE, handleState);
    socket.on(SOCKET_EVENTS.MATCH_UPDATE, handleUpdate);
    socket.on(SOCKET_EVENTS.PREDICTION_RESOLVED, handlePredictionResolved);

    return () => {
      socket.emit(SOCKET_EVENTS.MATCH_LEAVE, matchId);
      socket.off(SOCKET_EVENTS.MATCH_STATE, handleState);
      socket.off(SOCKET_EVENTS.MATCH_UPDATE, handleUpdate);
      socket.off(SOCKET_EVENTS.PREDICTION_RESOLVED, handlePredictionResolved);
    };
  }, [socket, matchId, user, refreshUser, pushToast]);

  const simulateBalls = useCallback(
    async (count = 1) => {
      if (!matchId) return;
      setSimulating(true);
      try {
        const result = await matchService.simulate(matchId, count);
        setMatch(result.match);
        setCommentary((prev) => {
          const fresh = [...result.events]
            .reverse()
            .filter((ev) => !prev.some((existing) => existing.id === ev.id));
          return [...fresh, ...prev].slice(0, 60);
        });
        matchStore.upsertMatch(result.match);
        if (result.resolvedPredictions.length > 0 && user) {
          void refreshUser();
        }
      } catch (err) {
        pushToast('Simulation failed', err instanceof Error ? err.message : undefined, 'error');
      } finally {
        setSimulating(false);
      }
    },
    [matchId, pushToast, refreshUser, user],
  );

  return { match, commentary, loading, simulating, error, refresh: load, simulateBalls };
}
