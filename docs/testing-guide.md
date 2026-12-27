# Testing Guide

Both `backend` and `frontend` are independently testable with **Vitest**.

## Commands

```bash
# Run all workspace tests
npm test

# Backend only (unit + Supertest API integration)
npm run test:backend

# Frontend only (unit + React Testing Library)
npm run test:frontend

# Typecheck all packages
npm run typecheck

# Lint codebase
npm run lint
```

## Backend Tests (`backend/tests/`)

- `cricketMath.test.ts` — Overs notation, run rate, required run rate, strike rate, economy, accuracy math.
- `ballOutcome.engine.test.ts` — Deterministic RNG checks for dot balls, fours, sixes, extras, and wickets.
- `prompt.guardrails.test.ts` — Domain enforcement, prompt-injection blocking, gambling refusal, output sanitization.
- `api.integration.test.ts` — End-to-end Supertest flows against `createApp()` using `STORAGE_MODE=memory`: health, matches, simulation, auth, predictions, chat, leaderboard, AI assistant, and 404 error contract.

## Frontend Tests (`frontend/tests/`)

- `formatters.test.ts` — Score, run rate, badge tones, and prediction label formatters.
- `MatchCard.test.tsx` — Component rendering for live fixtures, scores, status badge, and match notes.
