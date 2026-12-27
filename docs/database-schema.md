# Database Schema (MongoDB / Mongoose)

All Mongoose models live in `backend/src/models/*.model.ts`.

## Collections

### `users` (`User.model.ts`)

| Field                    | Type                | Notes                    |
| ------------------------ | ------------------- | ------------------------ |
| `username`               | `string`            | Unique, 3–24 chars       |
| `email`                  | `string`            | Unique, lowercase        |
| `passwordHash`           | `string`            | Bcrypt hash              |
| `role`                   | `'user' \| 'admin'` | Default `'user'`         |
| `points`                 | `number`            | Default `1000`, min `0`  |
| `predictionsTotal`       | `number`            | Total placed predictions |
| `predictionsCorrect`     | `number`            | Total won predictions    |
| `currentStreak`          | `number`            | Active winning streak    |
| `favoriteTeam`           | `string?`           | Optional team code       |
| `createdAt`, `updatedAt` | `Date`              | Timestamps               |

Index: `{ points: -1, predictionsCorrect: -1 }` for leaderboard ranking.

### `matches` (`Match.model.ts`)

Stores full fixture metadata (`slug`, `seriesName`, `venue`, `format`, `maxOvers`, `status`, `teamA`, `teamB`, `tossSummary`, `statusNote`, `currentInnings`, `startTime`) and embedded `innings[]` arrays containing `batters[]`, `bowlers[]`, and `recentBalls[]`.

Index: `{ status: 1, startTime: -1 }`.

### `commentaries` (`Commentary.model.ts`)

Stores immutable ball-by-ball events linked by `matchId`, `inningsNumber`, `overNumber`, `ballNumber`, `overLabel`, batter/bowler names, run breakdown, wicket metadata, and generated commentary text.

Index: `{ matchId: 1, inningsNumber: 1, createdAt: -1 }`.

### `predictions` (`Prediction.model.ts`)

Stores user predictions (`matchId`, `userId`, `username`, `type`, `selection`, `targetOver`, `stakePoints`, `rewardPoints`, `status`, `resolvedOutcome`, `resolvedAt`).

Index: `{ matchId: 1, status: 1, type: 1 }`.

### `chatmessages` (`ChatMessage.model.ts`)

Stores match-scoped fan chat messages (`matchId`, `userId`, `username`, `message`, `createdAt`).

Index: `{ matchId: 1, createdAt: -1 }`.

### `assistantlogs` (`AssistantLog.model.ts`)

Audit log for AI analyst queries (`userId?`, `matchId?`, `question`, `answer`, `source`, `createdAt`).
