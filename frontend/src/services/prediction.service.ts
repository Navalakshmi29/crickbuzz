import type { CreatePredictionInput, PredictionRecord } from '@crickpulse/shared';
import { apiClient } from './apiClient.ts';

export const predictionService = {
  listMine: (): Promise<PredictionRecord[]> =>
    apiClient.get<PredictionRecord[]>('/predictions/mine'),
  create: (input: CreatePredictionInput): Promise<PredictionRecord> =>
    apiClient.post<PredictionRecord>('/predictions', input),
};
