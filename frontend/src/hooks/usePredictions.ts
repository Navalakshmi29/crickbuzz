import { useCallback, useEffect, useState } from 'react';
import type { CreatePredictionInput, PredictionRecord } from '@crickpulse/shared';
import { predictionService } from '../services/prediction.service.ts';
import { useAuth } from './useAuth.ts';

export function usePredictions() {
  const { isAuthenticated, refreshUser } = useAuth();
  const [predictions, setPredictions] = useState<PredictionRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    if (!isAuthenticated) {
      setPredictions([]);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const data = await predictionService.listMine();
      setPredictions(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load predictions');
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    void load();
  }, [load]);

  const placePrediction = useCallback(
    async (input: CreatePredictionInput) => {
      const record = await predictionService.create(input);
      setPredictions((prev) => [record, ...prev]);
      await refreshUser();
      return record;
    },
    [refreshUser],
  );

  return { predictions, loading, error, refresh: load, placePrediction };
}
