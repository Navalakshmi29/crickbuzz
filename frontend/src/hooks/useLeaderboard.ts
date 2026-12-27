import { useCallback, useEffect, useState } from 'react';
import type { LeaderboardEntry } from '@crickpulse/shared';
import { leaderboardService } from '../services/leaderboard.service.ts';

export function useLeaderboard(limit = 20) {
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await leaderboardService.getTop(limit);
      setEntries(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load leaderboard');
    } finally {
      setLoading(false);
    }
  }, [limit]);

  useEffect(() => {
    void load();
  }, [load]);

  return { entries, loading, error, refresh: load };
}
