import type { ChatMessage } from './chat.types.js';
import type { BallEvent, MatchSummary } from './match.types.js';
import type { PredictionRecord } from './prediction.types.js';

export interface MatchUpdatePayload {
  match: MatchSummary;
  ballEvent?: BallEvent;
}

export interface PredictionResolvedPayload {
  matchId: string;
  resolved: PredictionRecord[];
}

export interface ServerToClientEvents {
  'match:state': (match: MatchSummary) => void;
  'match:update': (payload: MatchUpdatePayload) => void;
  'match:commentary': (event: BallEvent) => void;
  'chat:message': (message: ChatMessage) => void;
  'prediction:resolved': (payload: PredictionResolvedPayload) => void;
  'system:error': (payload: { code: string; message: string }) => void;
}

export interface ClientToServerEvents {
  'match:join': (matchId: string) => void;
  'match:leave': (matchId: string) => void;
  'chat:send': (payload: { matchId: string; message: string }) => void;
}
