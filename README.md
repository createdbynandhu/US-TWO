# US TWO · Version 2.2 — Final

A private, two-player couples game. A mobile-first cream, burgundy and rose-gold design with animated cards, private choices and nine game modes. No account or installation is required for players. This is a working single-instance web application, not a Figma mockup.

## Update an existing deployment

For an existing manually created Render Web Service, retain the same repository, service and URL. Upload the extracted files with their folder structure intact and deploy the latest commit. The service name in `render.yaml` is for a new Blueprint deployment; if your existing service is Blueprint-managed, preserve its original resource name in your own Blueprint to avoid creating a separate service. See UPDATE.md.

## Deploy on Render from GitHub

1. Extract the downloaded ZIP. In GitHub, create an empty repository (public or private). Upload the **contents** of the extracted folder, including `package.json`, `package-lock.json`, `render.yaml`, `public/`, `server/`, `test/`, and the hidden `.github/` folder if using GitHub Actions. Do not upload the ZIP itself. Commit the files to `main`.
2. In Render, select **New → Web Service**. Connect GitHub, then select your repository and branch. Do not select Static Site: this app needs a server.
3. Use the settings below. Leave Root Directory blank if these files are at the repository root.

| Setting | Value |
| --- | --- |
| Name | `us-two` (or a unique name) |
| Language / Runtime | Node |
| Branch | `main` |
| Build Command | `npm ci && npm run build` |
| Start Command | `npm start` |
| Health Check Path | `/health` |
| Instance | Free for testing, paid for better uptime |
| Environment variable (optional) | `ROOM_TTL_MINUTES=120` |

Render sets `PORT` automatically. The server listens on `0.0.0.0`. `NODE_VERSION` can be set to a supported Node 22 release; the supplied Blueprint pins 22.16.0, which was used for local tests. If using Render's Blueprint workflow instead, select **New → Blueprint**, select this repository, and review the settings from `render.yaml` before creating resources. You only need one web service; no database or extra paid service is required.

4. Click Deploy Web Service. After the service is live, open the Render URL on two separate phones or in two isolated browser sessions. Host creates a room; partner enters the six-character code. Both must be online and confirm the same shared game settings before the game begins.

Official docs: https://render.com/docs/web-services and https://render.com/docs/free

## Run locally

Install Node.js 22 or later (supported range 22–24). Open a terminal in the project folder:

```sh
npm ci
npm run build
npm test
npm start
```

Open `http://localhost:3000`. Test with a normal window and an incognito window, or two separate browser profiles. To use a second device on the same local network, use the computer's LAN IP with port 3000 and allow the port in your firewall. Render provides HTTPS when deployed. The local `.env.example` is a reference only; Node does not automatically load it with `npm start`. For local customization use `node --env-file=.env server/index.js` after creating `.env`.

## Game modes

Each individual mode has five authored cards (40 total across eight decks); Surprise draws a mix of distinct modes. Choose three or five rounds; every session shuffles the cards. Prompts and multiple-choice answers are available in English, Tamil and Thanglish. Interface controls are currently English.

- Truth or Dare: alternating turns; choose truth, dare or pass. Partners acknowledge completion together.
- Know Me: one partner selects their own preference, the other guesses; roles alternate.
- Secret Choices: independent choices with a simultaneous reveal.
- Flirty Cards: gentle romantic challenges with a pass option.
- Midnight Talks: private text responses up to 280 characters, revealed only after both submit.
- Love Wheel: either player triggers an animated spin and the server reveals a randomly shuffled challenge.
- Couple Battle: general knowledge questions, shuffled answer choices and correct-answer points.
- Date Quest: optional date activities, completed together or during a call.
- Surprise Us: a mix of the other eight modes.

Scoring is for entertainment only: 10 points per matching preference or correct quiz answer, 5 per completed challenge. Conversations have no points. Deep text may be skipped. Matching scores are not a relationship assessment.

## Private rooms and limitations

- A new host room gets a cryptographically random six-character code. Codes stay stable while the room is active; a new room generates a fresh code. The code is not a permanent user login. No public room directory exists.
- A room allows two players only. A 256-bit session token authorizes each player's requests, and is held in that browser tab's session storage. Reloading the same tab or transient disconnects can rejoin while the room is alive. Closing the tab can lose the token; there is no account recovery or seat replacement. Either player may close the room for both.
- The backend keeps private answers out of the other player's response until both have submitted. Either player can select the game, round count and question language. Both must confirm; any change clears both confirmations. Either can advance, spin, or return to the lounge. Stale lobby revisions, round IDs and duplicate submissions are rejected. Input validation, request limits, output escaping, a restrictive content security policy and entry rate limiting are included. This is not an externally audited security system; share your room code only with your partner.
- Synchronization uses authenticated HTTP polling approximately once per second (not WebSockets). There is no Redis, persistent database, chat, voice call, or account system. The UI uses dependency-free HTML/CSS/JavaScript with native Node HTTP APIs rather than React/Flutter. This deliberate choice simplifies Render deployment and reduces dependencies. Motion uses CSS and SVG, with reduced-motion support. A quiet, original Web Audio instrumental loop and independent synthesized game effects are included; no external recordings or network audio downloads. Each device can toggle music, effects, dark mode, and change music volume. Preferences are saved in localStorage. Audio begins after a user interaction due to browser autoplay restrictions.
- Room state is in memory for **one Node instance** only. Rooms expire after 120 minutes without a game action (configurable), and all rooms disappear on restart, redeploy, or free-tier sleep. Do not scale to multiple instances without replacing the room store with shared storage. Render Free can spin down after 15 minutes without incoming traffic; a cold start can delay the first page load. Active clients' polling counts as incoming traffic. A paid instance improves uptime but does not preserve in-memory rooms on restart.
- The design targets a 9:16 portrait desktop game frame; on phones it adapts to the actual viewport and scrolls vertically when needed for accessibility. This avoids clipped controls on shorter screens. Native iOS/Safari and live Render testing have not been performed.

## Tests

`npm test` runs twelve dependency-free Node integration tests: access restrictions, two-player capacity, invalid codes, session closure, expiration, all nine modes, hidden responses, duplicate/stale answer protection round transitions and shared selection with mutual confirmation. `npm run build` checks all server and browser modules for syntax. GitHub Actions runs both on pushes and pull requests.

V2 mobile Chromium smoke test used two independent mobile-sized contexts (390×844 and 360×640), injecting the exact client source with imports combined and a local request bridge to the real Node server because browser navigation is blocked in this environment. It passed separate theme/audio controls, preference storage writes, guest game selection, readiness reset, mutual confirmation, three Secret Choices rounds, guest advancement and lounge return. Actual audio output, real storage persistence across a browser restart, native devices, and live Render deployment remain unverified.

## Project layout

```
public/               HTML, CSS, UI logic and SVG brand mark
server/index.js       HTTP server, room lifecycle and authoritative game logic
server/content.js     Multilingual decks
test/rooms.test.js    Server integration tests
.github/workflows/    Continuous integration
render.yaml           Optional Render Blueprint
package.json          Scripts and Node runtime range
```

## Customize individual features

| Feature | File |
| --- | --- |
| Questions and translations | `server/content.js` |
| Game names, descriptions and icons | `public/game-catalog.js` |
| Shared game selection and ready confirmation | `server/lobby.js` |
| Background melody, tempo and game sound effects | `public/audio.js` |
| Default music, sound, volume and theme | `public/preferences.js` |
| Dark theme and settings appearance | `public/theme.css` |
| Main light theme and layout | `public/style.css` |
| Screen markup and client interactions | `public/app.js` |
| Room validation, privacy, scoring and HTTP endpoints | `server/index.js` |

Update just the files for your feature; coordinated protocol changes need both frontend and backend. Keep at least five cards per deck. Run `npm run build` and `npm test` before committing. Update notes for V1 users: replace the existing files at the same paths and add the new modules. The Render settings stay unchanged. A redeploy clears existing rooms, so start a fresh room. Do not upload the ZIP itself.

## Future Android and iOS apps (not built yet)

The server uses JSON endpoints independent of the browser UI: see `API.md`. A future Flutter or React Native client can reuse the same game backend. Use HTTPS, platform secure token storage, native audio controls and app lifecycle reconnection. Before public app-store release, consider a shared persistent room store, account/recovery policy, privacy review, accessibility and real-device testing. Native app packaging and store submission are outside V2.
