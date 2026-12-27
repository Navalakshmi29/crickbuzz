# Deployment Guide

## Environment Separation

Maintain separate `.env` files (never commit real secrets — only `.env.example` templates belong in git):

- **`backend/.env`** — `NODE_ENV=production`, `STORAGE_MODE=mongo`, `MONGODB_URI`, `REDIS_URL`, strong random `JWT_SECRET` (32+ chars), `CORS_ORIGIN`, optional `GEMINI_API_KEY`.
- **`frontend/.env`** — `VITE_API_BASE_URL` pointing to the deployed backend `/api`, `VITE_SOCKET_URL` pointing to the deployed backend origin.

## Production Build

```bash
npm ci
npm run build
```

This compiles:

1. `shared/dist/` (`@crickpulse/shared`)
2. `backend/dist/` (`node backend/dist/server.js`)
3. `frontend/dist/` (static assets for CDN / Nginx / Vercel / Netlify)

## Pre-Deployment Checklist

- Set `STORAGE_MODE=mongo` and confirm MongoDB replica set / Atlas network access.
- Provision Redis for multi-instance cache consistency (`REDIS_URL`).
- Rotate `JWT_SECRET` and configure strict `CORS_ORIGIN`.
- Verify `GET /api/health` returns `status: "ok"` and `mongoConnected: true`.
- Enable TLS termination in front of both HTTP and WebSocket (`wss://`) traffic.
