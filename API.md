# US TWO v3 — JSON API

HTTPS in production. Authenticated endpoints require `Authorization: Bearer <token>`; POST body must be JSON. All responses JSON; errors `{error}`. Never log tokens, keys, plaintext or private answers.

| Endpoint | Request / response |
| --- | --- |
| POST /api/create | `{name}` → `{token,state}` |
| POST /api/join | `{name,code}` → `{token,state}` |
| GET /api/state | authenticated player-specific game state |
| POST /api/action | `{action,...fields}` → updated state |
| GET /api/chat?since=0 | authenticated chat state, public keys, ciphertext messages after sequence ID, receipts, unread, typing |
| GET /api/chat?keysOnly=1 | same metadata without message bodies |
| POST /api/chat | `{action,...fields}` → `{ok:true}` |
| GET /health | `{ok:true}` |

`state.you`: 0 or 1. `state.lobby`: mode, count, style, mood, timer, ready, revision. `state.game`: mode/style/mood/timer, index, total, scores, finished and current round; null in lounge. `round.phase`: answer, review, reveal. Other player's answers omitted during answer phase. `round.remote` means encrypted open-ended response mode. `round.deadline` is Unix milliseconds or null.

Game actions:
- configure: `{revision,mode?,count?,style?,mood?,timer?}`. Modes truth, know, secret, flirty, deep, wheel, battle, date, surprise; count 3/5; style remote/together; mood mixed/cute/romantic/funny/flirty/deep; timer 0/30/60 seconds. Any change clears both confirmations.
- ready: `{revision,ready}`. Both confirm current revision to start.
- choose: `{round,choice}` truth/dare/pass, current turn only.
- spin: `{round}` wheel once.
- answer: `{round,answer}`. Multiple choice uses zero-based index or pass. Together-mode deep uses text <=500 characters or pass; other challenges done/pass. Remote open-ended uses encrypted envelope `{iv,data}` or pass; Truth/Dare only active answerer, other player reviews. Long-distance non-Truth open-ended requires both submit or pass before reveal/review.
- review: `{round,accept}` boolean; reviews the other player's encrypted answer; once only; no self review.
- skip: `{round}` zero points, discards locked answers; either player.
- next: `{round}` only after reveal; either player.
- lobby: `{round}` returns to lounge, ends game.
- leave: closes room for both.

Chat actions:
- key: `{key:{kty:'EC',crv:'P-256',x,y}}`, canonical public key only, immutable per seat.
- send: `{payload:{iv,data}}` encrypted envelope; no plaintext fallback.
- typing: indicates 3 seconds of activity.
- delivered/read: `{id}` monotonic sequence watermark.

Message payload plaintext before encryption: `{kind:'text',text}`, `{kind:'reaction',text}`, or `{kind:'voice',mime,data}` (base64url audio). Game answer payload uses text or voice. See `public/crypto.js` for exact canonical key order, HKDF directional derivation, AES-GCM AAD, encoding and fingerprint procedure; scope is `chat` or `round:<round id>`. Client must verify both public keys by comparing the entire fingerprint externally before sharing content. This protocol is not audited or stable for public native-app use. A future native implementation should use platform-secure storage and a professionally reviewed messaging protocol. Poll state once per second and chat every ~1.3 seconds, send `since` after successful processing. Handle 401 by resetting local session, 409 by refreshing state and 429 by backing off. Rooms expire and disappear on server restart. No native apps included.
