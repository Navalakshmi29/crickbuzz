# API Documentation

Base URL: `http://localhost:5000/api`

All responses share a consistent envelope defined in `shared/types/api.types.ts`:

```json
{
  "success": true,
  "data": {},
  "timestamp": "2026-12-22T12:00:00.000Z"
}
```

Errors return:

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Request validation failed",
    "details": [{ "field": "email", "message": "Please provide a valid email address" }]
  },
  "timestamp": "2026-12-22T12:00:00.000Z"
}
```

## Endpoints

### Health

- `GET /health` — Server status, uptime, storage mode, Mongo/Redis/Gemini readiness.

### Auth

- `POST /auth/register` — Body: `{ username, email, password, favoriteTeam? }` → `201` `{ user, token }`
- `POST /auth/login` — Body: `{ email, password }` → `200` `{ user, token }`
- `GET /auth/me` _(Bearer)_ → `200` `UserProfile`

### Matches & Simulator

- `GET /matches?status=&format=` — List fixtures with optional filters.
- `GET /matches/:matchId` — Full match scorecard + recent commentary.
- `GET /matches/:matchId/commentary?limit=30&innings=` — Ball-by-ball commentary stream.
- `POST /matches/:matchId/simulate` — Body: `{ count?: 1..12 }` — Advance live simulation and settle matching predictions.

### Predictions _(Bearer required)_

- `POST /predictions` — Body: `{ matchId, type, selection, targetOver?, stakePoints }` → `201` `PredictionRecord`
- `GET /predictions/mine` — Authenticated user prediction history.

### Leaderboard

- `GET /leaderboard?limit=20` — Top predictors ranked by points and accuracy.

### Chat

- `GET /chat/:matchId?limit=50` — Recent chat messages for a match.
- `POST /chat` _(Bearer)_ — Body: `{ matchId, message }` → saves and broadcasts via Socket.IO.

### AI Assistant

- `POST /assistant/ask` — Body: `{ question, matchId? }` → `200` `{ answer, source, matchId, suggestions, createdAt }`. Rate limited to 20 req/min.
