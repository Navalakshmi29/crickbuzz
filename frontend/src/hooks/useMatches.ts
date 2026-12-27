import { useCallback, useEffect, useState } from 'react';
import type { MatchFormat, MatchStatus, MatchSummary } from '@crickpulse/shared';
import { matchService } from '../services/match.service.ts';
import { matchStore } from '../store/matchStore.ts';

export function useMatches(filters?: { status?: MatchStatus; format?: MatchFormat }) {
  const status = filters?.status;
  const format = filters?.format;
  const [matches, setMatches] = useState<MatchSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await matchService.list({ status, format });
      setMatches(data);
      matchStore.setMatches(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load matches');
    } finally {
      setLoading(false);
    }
  }, [status, format]);

  useEffect(() => {
    void load();
  }, [load]);

  return { matches, loading, error, refresh: load };
}
