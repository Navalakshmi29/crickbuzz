# AI Integration (Gemini + Guardrails)

The AI Cricket Analyst lives in `backend/src/ai/` and is orchestrated by `backend/src/services/assistant.service.ts`.

## Architecture

1. **`prompt.guardrails.ts`** — Runs _before_ any LLM call:
   - Strips control characters and normalizes whitespace.
   - Blocks prompt injection / jailbreak phrases (`ignore previous`, `system prompt`, etc.).
   - Blocks real-money gambling / match-fixing requests.
   - Blocks credential / sensitive data requests.
   - Verifies cricket domain relevance.
   - Sanitizes and caps output length via `sanitizeAssistantOutput`.
2. **`cricketAssistant.prompt.ts`** — Builds a concise system prompt grounded in the selected live match's score, overs, CRR, target, and RRR.
3. **`gemini.client.ts`** — Calls the Gemini REST API (`generateContent`) using native `fetch` with a 12-second `AbortController` timeout and low temperature (`0.4`).

## Fallback Behaviour

- When `GEMINI_API_KEY` is empty or the Gemini API is unreachable, `assistant.service.ts` returns a deterministic, cricket-accurate fallback response grounded in live match data (`source: "fallback"`).
- When a request fails guardrails, it never hits Gemini and returns `source: "guardrail"`.

## Logging & Rate Limiting

- Route `POST /api/assistant/ask` uses `aiRateLimiter` (20 requests/minute).
- When MongoDB is connected, interactions are audited in `AssistantLogModel`.
