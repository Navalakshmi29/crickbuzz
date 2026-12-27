# crickbuzz (CrickPulse) — Full-Stack Live Cricket Platform

CrickPulse is a professionally architected TypeScript full-stack platform for live cricket scores, ball-by-ball commentary, real-time predictions, global leaderboards, live fan chat, and a Gemini-powered cricket AI analyst.

## Project Structure

```text
crickbuzz/
├── shared/          # Shared TypeScript types, Socket.IO events, cricket constants & Zod schemas
├── backend/         # Layered Express + Socket.IO + Mongoose + Redis API & ball simulator
├── frontend/        # React 19 + Vite + Tailwind CSS SPA
├── docs/            # Architecture, schema, API, WebSocket, AI, testing & deployment guides
├── eslint.config.mjs
├── tsconfig.base.json
└── package.json
```

## Key Features

- **Live Scoreboard & Ball-by-Ball Commentary** — Powered by a weighted cricket delivery simulator with real-time Socket.IO streaming.
- **Interactive Predictions & Leaderboard** — Virtual-point wagers on next ball, over runs, and match winner, automatically settled as deliveries are bowled.
- **Live Fan Chat** — Match-scoped rooms backed by JWT-authenticated WebSocket and REST endpoints.
- **AI Cricket Analyst** — Gemini REST integration with live match grounding, domain guardrails, prompt-injection defense, and deterministic fallback mode.
- **Dual Storage Architecture** — Production-ready Mongoose/MongoDB & Redis layers plus `STORAGE_MODE=memory` for instant local preview and isolated integration tests.

## Quick Start

```bash
# 1. Install workspace dependencies
npm install

# 2. Copy environment templates
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env

# 3. Build shared package
npm run build:shared

# 4. Run backend (in terminal 1)
npm run dev:backend

# 5. Run frontend (in terminal 2)
npm run dev:frontend
```

- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:5000/api`
- Health check: `http://localhost:5000/api/health`

## Scripts

| Command                | Description                                              |
| ---------------------- | -------------------------------------------------------- |
| `npm run build`        | Build `shared`, `backend`, and `frontend`                |
| `npm run typecheck`    | Run strict TypeScript typechecking across all workspaces |
| `npm test`             | Run backend and frontend Vitest suites                   |
| `npm run lint`         | Lint the full repository with ESLint                     |
| `npm run format:check` | Check formatting with Prettier                           |

## Documentation

- [Architecture](docs/architecture.md)
- [Database Schema](docs/database-schema.md)
- [API Documentation](docs/api-documentation.md)
- [WebSocket Flow](docs/websocket-flow.md)
- [AI Integration](docs/ai-integration.md)
- [Testing Guide](docs/testing-guide.md)
- [Deployment Guide](docs/deployment-guide.md)

## Security Notes

- Never commit `.env` files, API keys, JWT secrets, or database credentials.
- Set `STORAGE_MODE=mongo` and a strong `JWT_SECRET` (32+ chars) in production.
