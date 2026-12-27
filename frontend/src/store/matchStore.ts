import type { MatchSummary } from '@crickpulse/shared';

type Listener = () => void;

interface MatchStoreState {
  matches: Record<string, MatchSummary>;
  selectedMatchId: string | null;
}

const state: MatchStoreState = {
  matches: {},
  selectedMatchId: null,
};

const listeners = new Set<Listener>();

function emit(): void {
  listeners.forEach((listener) => listener());
}

/** Lightweight external store for live match updates shared across components. */
export const matchStore = {
  subscribe(listener: Listener): () => void {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },

  getSnapshot(): MatchStoreState {
    return state;
  },

  setMatches(matches: MatchSummary[]): void {
    const next: Record<string, MatchSummary> = { ...state.matches };
    matches.forEach((match) => {
      next[match.id] = match;
    });
    state.matches = next;
    emit();
  },

  upsertMatch(match: MatchSummary): void {
    state.matches = { ...state.matches, [match.id]: match };
    emit();
  },

  setSelectedMatch(matchId: string | null): void {
    if (state.selectedMatchId === matchId) return;
    state.selectedMatchId = matchId;
    emit();
  },
};
