# WebSocket Flow (Socket.IO)

Event names and payload types are defined once in `shared/constants/events.constants.ts` and `shared/types/socket.types.ts`.

## Connection & Auth

- Spectators may connect without a token to receive live match updates.
- Authenticated users pass `{ auth: { token } }` in the Socket.IO handshake.
- `socketAuth.middleware.ts` verifies the JWT and attaches `socket.data.user`.

## Rooms

- `match:<matchId>` — Live scoreboard snapshots, ball-by-ball commentary, and prediction resolution events.
- `chat:<matchId>` — Real-time fan chat messages for that match.

## Client → Server Events

| Event         | Payload                | Behavior                                                                                                        |
| ------------- | ---------------------- | --------------------------------------------------------------------------------------------------------------- |
| `match:join`  | `matchId: string`      | Joins `match:<matchId>` and `chat:<matchId>`, immediately emits `match:state`.                                  |
| `match:leave` | `matchId: string`      | Leaves both rooms.                                                                                              |
| `chat:send`   | `{ matchId, message }` | Requires authenticated socket; validates with `sendChatMessageSchema`, persists, and broadcasts `chat:message`. |

## Server → Client Events

| Event                 | Payload                 | Trigger                                                                      |
| --------------------- | ----------------------- | ---------------------------------------------------------------------------- |
| `match:state`         | `MatchSummary`          | Sent on `match:join`.                                                        |
| `match:update`        | `{ match, ballEvent }`  | Every simulated delivery.                                                    |
| `match:commentary`    | `BallEvent`             | Every simulated delivery.                                                    |
| `chat:message`        | `ChatMessage`           | New chat message via REST or WebSocket.                                      |
| `prediction:resolved` | `{ matchId, resolved }` | When pending predictions settle after a delivery, over, or match completion. |
| `system:error`        | `{ code, message }`     | Auth or validation failure on socket event.                                  |
