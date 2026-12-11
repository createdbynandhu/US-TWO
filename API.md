# US TWO v2 — client integration

The server exposes JSON over HTTP; use HTTPS in production. A native client can reuse the same API. All responses are JSON; authenticated calls use `Authorization: Bearer <token>`. POST requests use `Content-Type: application/json`. Never log tokens or private answers.

| Endpoint | Request | Result |
| --- | --- | --- |
| POST /api/create | `{name, lang}` | `{token, state}` |
| POST /api/join | `{name, code}` | `{token, state}` |
| GET /api/state | authenticated | latest player-specific state |
| POST /api/action | `{action, ...fields}` | updated player-specific state |
| GET /health | none | `{ok: true}` |

`lang`: 0 English, 1 Tamil, 2 Thanglish. `state.you` is 0 or 1. `state.lobby` contains `mode`, `count`, `ready` (two booleans), and `revision`. `state.game` is null in the lounge; otherwise contains scores, round index, total, finished, and current round. The server omits the other player's answer and quiz solution before reveal. Poll once per second while the room is active. Handle 401 by returning to entry, 409 by fetching fresh state, 429 by backing off. Codes are six characters; room tokens are separate bearer credentials. Rooms expire, and are lost on server restart.

Actions:
- `configure`: `{revision, mode?, count?, lang?}`. Either player can change the selection. Both readiness flags clear if settings change. `mode`: truth, know, secret, flirty, deep, wheel, battle, date, surprise. `count`: 3 or 5.
- `ready`: `{revision, ready}`. When both confirm the current revision, the game begins automatically. Both must be connected.
- `choose`: `{round, choice}`; truth/dare/pass; current turn only.
- `spin`: `{round}`; either player once per wheel round.
- `answer`: `{round, answer}`; option index or pass for multiple choice, text (1–280 characters) for deep, done/pass for challenges.
- `next`: `{round}`; either player after reveal.
- `lobby`: `{round}`; either player can end the current game and return to the lounge.
- `leave`: closes the room for both.

`round` is the current `state.game.round.id`. Error responses contain `{error}`. 409 means state changed or the action is not currently allowed. See `server/index.js` and integration tests for validation and exact payload details. This API is not yet versioned or externally security-audited. For mobile app release, introduce a stable versioning policy and native secure storage before distribution.
