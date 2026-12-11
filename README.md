# US TWO · Version 3.0 — Long Distance Edition

A private, two-player, mobile-first couples website. All UI, questions and challenges are in English. Chat and written answers accept Unicode, so players can use any language their keyboard supports. No native app, account or installation required.

## Update your existing Render website

Use the **same GitHub repository and existing Render Web Service**. Do not create a new service. Extract the ZIP, copy its contents into the cloned repository, preserving `public/`, `server/`, `test/` and root files. Replace matching files. Commit and push to `main`. In Render, choose Manual Deploy > Deploy latest commit if auto-deploy is disabled. Existing rooms reset on deploy; both players should refresh and create a new room. See `UPDATE.md`.

| Render setting | Value |
| --- | --- |
| Service type | Web Service (not Static Site) |
| Runtime | Node |
| Branch | main (or existing connected branch) |
| Root directory | Empty if package.json is at repository root |
| Build command | `npm ci && npm run build` |
| Start command | `npm start` |
| Health check | `/health` |
| Instance | Existing free or paid service |
| Optional environment | `ROOM_TTL_MINUTES=120` |

The existing service URL remains the same. `render.yaml` is only needed for new or Blueprint-managed deployments; preserve the resource name of an existing Blueprint. No database or additional service is required. Render assigns `PORT`. See https://render.com/docs/web-services.

## Local setup

Node.js 22–24. Run `npm ci`, `npm run build`, `npm test`, `npm start`. Open `http://localhost:3000` in two different browser profiles. HTTPS or localhost is required for browser Web Crypto and microphone access. Do not test private chat over plain HTTP on a LAN IP. Use the deployed HTTPS URL on physical phones. Local `.env.example` is a reference; `node --env-file=.env server/index.js` loads your own local settings.

## How to play

1. Create a room, share its six-character invite code privately, and have the partner join. Maximum two players; no public rooms.
2. Open **Chat** on both devices. Compare the entire matching security fingerprint in person or over a separate trusted call. Each person selects **Codes match** only if identical. This unlocks encrypted messages, reactions and remote written/voice answers. Do not verify a mismatch.
3. Either partner may choose a game, Together or Long distance, number of rounds, mood, and an optional 30/60-second answer timer. Changing settings resets both confirmations. Both select Ready to start.
4. Long-distance open-ended cards support a typed response (500 characters) or voice note (up to 20 seconds and 300 KB). Truth or Dare alternates the active answerer; the other reviews. Other open-ended modes hide both responses until both submit, then each reviews the other's answer. Accept earns 10 points; Not quite earns zero. Multiple-choice games retain their selection mechanics.
5. Together Mode supports spoken/physical challenges with Done/Pass (5/0 points) and written Midnight Talks (no points). Either player can skip an entire round without points; a skip discards its locked answers. When an answer timer expires, missing answers become passes. Review has no deadline. Secret choice and quiz scores are computed by the server. Scores are for fun, not a measure of your relationship.
6. Chat works from the lounge and gameplay without interrupting the game. Text (up to 2,000 characters), voice messages, emoji reactions, online/typing status, delivered/read receipts, and unread count are included. Chat notifications use independent game-sound preferences. Voice recording requires microphone permission and compatible browser codecs.
7. Themes, background instrumental music, volume and independent system sound settings are saved on each device. Audio starts after user interaction because of browser autoplay policies.

Nine modes: Truth or Dare, Know Me, Secret Choices, Flirty Cards, Midnight Talks, Love Wheel, Couple Battle, Date Quest and Surprise Us. Original 40 cards plus 25 mood-specific prompts (Cute, Romantic, Funny, Flirty, Deep); mood changes open-ended questions, not quiz correctness or choice mechanics. Three or five rounds. Randomized decks; Surprise uses a mixture of distinct modes.

## Security and privacy — important

The application implements client-side content encryption for chat text, voice messages, reactions, and Long-distance open-ended answers. P-256 ECDH, HKDF-SHA-256 and AES-256-GCM with random 96-bit IVs, directional keys and authenticated room/sender/scope context are implemented in `public/crypto.js` using Web Crypto. Only public keys and encrypted envelopes go to the server for these features. Both users must independently compare the full SHA-256 fingerprint of the room and ordered public keys outside the chat to authenticate the peer. Key replacement is rejected by the server. Keys are held in memory and in this tab's sessionStorage (as a private JWK) for reload recovery. They are cleared by the application when the session ends. There is no plaintext fallback for encrypted features. This is a custom, unaudited implementation, not equivalent to a mature audited messaging protocol. It has no per-message ratchet or forward secrecy. A malicious/compromised web host can replace the JavaScript, and a compromised device or browser extension can access messages. The server still sees metadata (room, player names, timing, ciphertext lengths, receipts and scores), multiple-choice answers, Together-mode responses and session tokens. It can control delivery. It cannot decrypt the encrypted payloads when the delivered client is trusted and the keys stay private. Do not market this as independently audited, anonymous or guaranteed secure. Review security before public release.

A separate 256-bit bearer token is stored in each tab. Reloading the same tab resumes an active room, including its verified identity. Closing the tab or clearing session storage can lose access; there is no account recovery. A new room gets a new code. Room chat/answers are in memory, not a database. Either person can end the room, and it expires after 120 minutes without room activity (game action, message or key registration; polling alone does not extend it). No persistent chat history. A recipient can still save, copy or screenshot messages. Server restarts, deploys or free-tier sleep clear rooms. Chat is capped at 250 messages and roughly 4 MB of encoded ciphertext per room. This prototype caps active rooms at 20 per server for memory safety; this is not load-tested. One Node instance only, using HTTP polling (roughly 1–1.3 s); no external services, no WebSocket scaling. Free hosting can cold-start. Before wider use, add a reviewed security protocol, load testing, abuse controls, production monitoring, and a shared temporary room store if scaling to multiple instances.

## Modular customization

| Change | File |
| --- | --- |
| English cards and mood prompts | `server/content.js` |
| Game tiles and descriptions | `public/game-catalog.js` |
| Game settings and mutual readiness | `server/lobby.js` |
| Room rules, scoring, timers and actions | `server/index.js` |
| Chat storage, receipts and limits | `server/chat.js` |
| Encryption primitives | `public/crypto.js` |
| Chat UI, voice recording, encrypted answer rendering | `public/chat-ui.js` |
| Gameplay screens | `public/app.js` |
| Chat styles and new UI controls | `public/v3.css` |
| Main style and dark mode | `public/style.css`, `public/theme.css` |
| Background music and sound effects | `public/audio.js` |
| Personal device preferences | `public/preferences.js` |

Run the build syntax checks and integration tests before committing changes. Keep at least five cards in each deck. Crypto or API protocol changes require coordinated client and server updates and a security review. `API.md` documents the backend for a future Android/iOS client, but **no mobile app has been created**.

## Verification

`npm ci` installs no third-party runtime dependencies. `npm run build` checks syntax. `npm test` exercises room access and expiry, all nine game modes, mutual selection, cryptographic round trips, Unicode, tamper rejection, key recovery, private-room isolation, encrypted chat, receipts, five remote open-ended game modes, review scoring, skip and timer behavior. Two mobile-sized Chromium contexts were also exercised using a local HTTP request bridge and the exact crypto module in Node Web Crypto; direct browser navigation is blocked in the test environment. Media capture was mocked to test voice message/answer submission, not actual microphone/audio playback. Native browser Web Crypto under HTTPS, real microphone capture, Safari/iPhone compatibility, sound output and live Render deployment require real-device testing. See SECURITY.md before releasing publicly.
