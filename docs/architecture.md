# CrickPulse System Architecture

CrickPulse is structured as a TypeScript monorepo using npm workspaces with three packages:

- **`@crickpulse/shared`** (`shared/`) — Single source of truth for API contracts, Socket.IO event names & types, cricket domain constants, and Zod validation schemas.
- **`@crickpulse/backend`** (`backend/`) — Layered Express + Socket.IO + Mongoose + Redis API server with a real-time ball-by-ball simulation engine and Gemini AI integration.
- **`@crickpulse/frontend`** (`frontend/`) — React 19 + Vite + Tailwind CSS single-page application consuming `@crickpulse/shared` types and streaming live updates via Socket.IO.

## High-Level Diagram

```mermaid
flowchart LR
  FE["Frontend (React + Vite)"] -->|REST /api/*| API["Express API + Validators"]
  FE <-->|WebSocket| IO["Socket.IO Server"]
  API --> SVC["Services Layer"]
  IO --> SVC
  SVC --> REPO["Repositories"]
  REPO --> MONGO["MongoDB (Mongoose)"]
  SVC --> CACHE["Cache Service"]
  CACHE --> REDIS["Redis (with Memory Fallback)"]
  TICK["Simulation Ticker Job"] --> SIM["Match Simulator Engine"]
  SIM --> SVC
  SVC --> AI["Gemini AI Client + Guardrails"]
```

## Backend Layer Responsibilities

1. **Routes** (`src/routes/`) — Express route registration, auth middleware, rate limiting, and validator attachment.
2. **Validators** (`src/validators/`) — Bind `@crickpulse/shared` Zod schemas to HTTP `body`, `query`, and `params`.
3. **Controllers** (`src/controllers/`) — Parse HTTP input, invoke services, format uniform `ApiResponse<T>` payloads, and pass errors to `next()`.
4. **Services** (`src/services/`) — Pure business logic, orchestration, prediction settlement, caching, and AI grounding.
5. **Repositories** (`src/repositories/`) — Persistence boundary supporting both MongoDB/Mongoose (`STORAGE_MODE=mongo`) and in-memory stores (`STORAGE_MODE=memory`) for deterministic tests and zero-dependency local runs.
6. **Models** (`src/models/`) — Mongoose schemas and indexes.
7. **Sockets** (`src/sockets/`) — JWT socket auth, match/chat room lifecycle, and broadcast hooks decoupled from services via `registerMatchBroadcastHooks`.
8. **Simulator** (`src/simulator/`) — Weighted ball outcome engine, commentary generator, innings progression, and seed fixtures.
9. **AI** (`src/ai/`) — Input/output guardrails, system prompt grounding, and Gemini REST API client.
10. **Jobs** (`src/jobs/`) — Periodic live simulation ticker and leaderboard cache refresh.

## Frontend Layer Responsibilities

- `components/` grouped strictly by domain (`common`, `layout`, `scoreboard`, `commentary`, `predictions`, `leaderboard`, `chat`, `assistant`).
- `pages/` compose domain components into route views.
- `hooks/` encapsulate data fetching, Socket.IO room subscriptions, and state synchronization.
- `services/` centralize HTTP (`apiClient.ts`) and Socket.IO transport.
- `context/` provides `AuthProvider`, `SocketProvider`, and `ToastProvider`.
- `store/` holds `matchStore.ts` for cross-component live match snapshots.
- `routes/` handles route definitions and `ProtectedRoute`.
