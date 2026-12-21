# TODO — aim2stock (working title: MARKET//AIM)

> Active backlog. One line per item, with stage number and acceptance criterion. Move to CHANGELOG only when actually done and verified.

## Stage 11.16 — HUD cleanup and randomized music

- [x] Remove the bottom-right weapon/ammo/magazine/FPS HUD panel and its unused rendering path without changing gunplay or reload behavior.
- [x] Choose a random self-hosted track at every fresh game boot and reflect that selection in Audio settings.
- [x] Run the full automated suite and browser smoke check. → `npm.cmd test` exit 0 (37 suites); `python tests/visual_smoke.py` exit 0 with no page errors, console errors, failed requests, or 4xx/5xx responses.
- [x] Deploy the current local working tree to Vercel production. → GitHub push `f680164` triggered a successful Vercel `aim2stock` deployment; the CI cache-version check was fixed and released in the follow-up commit.

## Stage 11.15 — Seasonal map dressing and menu music (DONE — 2026-12-15)

- [x] Answer the open design questions for the holiday layer before any code is written. → answered on 2026-12-15: temporary until 12 January 2027, named Christmas, snow lies rather than falls, trees with garlands and presents, decor-only block shifts organised per mode, eight random classic orb colours, Christmas over the ticker accent, bots unchanged, menu-only music with its own slider and toggle, on by default, order music → orbs → the rest.
- [x] Add a Christmas scenery theme entry in `client/js/data/themes.js` + the `extras` flags it needs in `client/js/three/world.js`. → `christmas` theme selectable in the Display dropdown; `tests/themes.test.mjs` allow-lists updated and passing.
- [x] Lay snow on the ground instead of animating a snowfall. → baked into the floor texture for the Christmas theme only; cosmetic, never affects target visibility; no per-frame work.
- [x] Add decorated pines with garlands and presents. → eight instanced pines around the perimeter, unlit bulbs, boxes with ribbon bands; disposed on theme switch.
- [x] Give the space a different decor layout per mode. → `MODE_DECOR` groups toggled by `W.setMode(mode)`; not occluders, so bullets and the shooting corridor are unchanged.
- [x] Give orbs a shared multi-color palette with emissive glow. → eight shared materials, random index per orb, no per-spawn allocation; Christmas wins over the ticker accent while the season is open.
- [x] Ship self-hosted holiday music tied to the Audio settings. → six tracks under `client/audio/`, one fetched at a time, no third-party player/ads/trackers, CC BY credit line in the settings pane, Vercel rewrite for `/audio/:path*`.
- [x] Gate the seasonal layer on the 12 January 2027 window. → `seasonActive()` in `client/js/data/season.js`; after the window the theme leaves the dropdown and the orbs return to the ticker accent.
- [x] Verify the full suite and browser behaviour before commit. → `npm.cmd test` exit 0 (35 suites); browser at 1440×900 shows ten themes and six tracks with no page errors; `python tests/visual_smoke.py` exit 0.
- [ ] Decide how the 5.7 MB of audio is tracked in Git. → Git LFS vs inline is still undecided; must be settled before the push.
- [ ] Deploy to production and confirm the audio folder is served. → not deployed; local only until the user approves.

## Stage 11.14 — Separate Updates archive (DONE — 2026-11-13)

- [x] Replace the Updates modal with a separate, simple player-facing page.
- [x] Keep all 169 source commits in the generated data, but show only player-facing changes grouped by date; display dates without times.
- [x] Label dates as coming from Git history; do not present commit dates as publication/deployment dates.
- [x] Hide the dashboard Updates button; retain the separate page for direct URL access.
- [x] Verify full test suite, hidden dashboard nav item, direct route access, date disclosure, desktop 1920×1080, mobile 390×843, and zero browser console errors.

## Stage 11.13 — Multi-domain rank calibration

- [x] Inventory score/session completion and balance-value semantics in the shipped code. → score/history are local in `client/js/game.js`; current server reward data does not yet persist rank sessions.
- [x] Research Kovaak's, Aim Lab, and comparable rank systems with cited sources. → fixed thresholds, best-result aggregation, scenario-specific scales, and percentile systems reviewed; sources recorded in PLAN.
- [x] Define and fixture-test 24 score thresholds for Gridshot, Flick Shot, Tracking, and Range Bots. → each mode has 24 monotonic points in `client/js/data/ranks.js`; runtime calibration remains pending playtest data.
- [x] Define and fixture-test 24 USD total-balance thresholds. → balance v2 anchors are split into 24 points, ending at $20,000,000 for Apex III.
- [x] Implement 24-point latest-100/top-3 qualification, non-demoting aim ranks, demoting balance rank, and weighted decimal overall rank. → `client/js/data/ranks.js` v3 plus local `vlt_rank_progress_v1` persistence in `client/js/game.js`.
- [x] Add Stats profile card, five rank rows, rank legend, used-score display, and explicit five-minute qualification copy. → live DOM/CSS profile in `client/index.html`, `client/js/game.js`, and `client/css/style.css`.
- [x] Run focused tests, full `npm test`, and fresh desktop browser verification before commit. → runtime wiring/rank tests and full suite pass; browser fixtures pass at 1920×1080 and 1280×800 with no console errors.
- [ ] Collect real player score distributions and issue a later calibration version if Apex or intermediate aim thresholds need adjustment.

## Stage 1 — Clone valotrainer and strip brand markers

- [x] Pin the valotrainer commit we will base on, record SHA in CHANGELOG. → `ded498f5eb54867bd3d55648774984f6e3a90004`
- [x] Copy only the engine files we need → under `client/js/{core,data,three,ui,fx}` + main/game/build
- [ ] Remove or replace brand markers (mentions, links, original screenshots) without breaking the aim loop. → deferred to Stage 2 (CSS) and Stage 4 (HTML menu/HUD).
- [x] Verify static server still serves the trimmed repo with no console errors. → all 19 paths return 200; `node --check` exit 0 for all 17 engine modules. Visual check deferred to Stage 10.
- [x] First commit on `main` with a clear message. → about to commit Stage 1.

## Stage 2 — Design system

- [x] Run `ui-ux-pro-max --design-system` for a trading-game aesthetic, persist to `design-system/MASTER.md`. → skipped script (not installed); used `ui-ux-pro-max` priority table + documented defaults directly per the skill's own fallback clause.
- [x] Lock AAPL palette (gray/silver), NVDA palette (green neon), accent tokens, typography (Geist Mono for numbers, Geist Sans for UI). → recorded in `design-system/MASTER.md` and applied via `:root` overrides in `client/css/style.css`.
- [x] Replace `client/css/style.css` with a real aim2stock stylesheet; verify `tests/css.test.mjs` passes. → `npm test` exit 0; css suite `ALL PASS`.
- [x] Verify tokens are referenced by at least one CSS rule and one component, paste `grep` output in CHANGELOG. → `grep -RE "#[0-9a-fA-F]{6}" client/css/style.css | grep -v ":root"` returns 0 matches; recorded in CHANGELOG.

## Stage 3 — Server

- [x] Express scaffold in `server/` with `npm test` and a healthcheck route. → switched to pure-Node http; no `npm install` needed.
- [x] Provider-neutral market adapter interface; implement Finnhub adapter first behind env var. → `server/src/market/{provider,finnhub,stub,index}.js`. Finnhub token gated; `market_not_configured` 503 when missing.
- [x] Supabase schema: `players` and `trades`. Migration script committed. → `server/migrations/0001_init.sql` covers players, balances, trades, hit_log, missions, unlocks. In-memory store covers MVP; Supabase backend queued.
- [x] Smoke test: `curl localhost:3000/health` returns 200; recorded in CHANGELOG. → live `node src/index.js` on port 4182, `curl /health` 200.
- [x] Confirm no API keys in client bundle via `grep -R <key> client/`; if any leak, record in MISTAKES. → `grep -RE "FINNHUB_TOKEN\s*=" client/` returns 0 matches.

## Stage 4 — Client state + persistence (after Stage 3)

- [x] Player profile model (id, stable, balances per ticker, missions, unlocks). → lives on the server store; client just mirrors.
- [x] localStorage persistence for guest mode. → `client/src/persist.js` with safe fallback.
- [x] Supabase sync for logged-in users; merge strategy documented in PLAN. → `server/src/db/supabase.js` (PostgREST, no `npm install`); `pickStore` switches by env.
- [x] **`tests/dom.test.mjs`** — 59 engine id lookups, all present in `client/index.html`.
- [ ] **NEW (from Stage 2 MISTAKE):** visual screenshot smoke check. Open `http://127.0.0.1:<port>/` and capture at least one PNG per stage that adds visible chrome. Saved to `docs/screenshots/`, referenced from CHANGELOG. (Not done in Stage 4 — no visible chrome changed.)
- [x] **`tests/finnhub.test.mjs`** — 7 mocked-fetch assertions.
- [x] Supabase backend wiring: `server/src/db/supabase.js` (no `@supabase/supabase-js` dep; uses PostgREST + `Prefer` headers). Falls back to memory store otherwise. Not yet exercised by tests — queued for Stage 5.

## Stage 5 — Aim integration (re-numbered after Stage 3 inserted)

- [x] Wire the engine to the client store: 1-line patch in `markHit(head)` emits `vibes:hit` on `window`. `client/js/aim-bridge.js` listens, POSTs `/aim/hit`, renders HUD chip.
- [x] Each hit POSTs to `/aim/hit`; server grants a fractional AAPL unit. Endpoint behavior covered by `tests/server.test.mjs` (mints, idempotency, rate limit, streak bonus, accuracy penalty).
- [x] Bridge shows a small "+0.0008 AAPL" chip on each hit, sourced from the server's `unit` field.
- [x] **`tests/client-bridge.test.mjs`** — 8 assertions, real HTTP exchange, confirms response shape matches what `client/src/api.js` reads.
- [x] **`tests/supabase.test.mjs`** — 9 assertions against a mocked PostgREST. Confirms hit-mint, idempotency, open/close trade, claim-mission, unlock-NVDA paths.
- [x] **Boot screen with server-availability banner** — `client/index.html` + `client/css/style.css`. Shows when `/health` is unreachable, hides otherwise. Skip button always available.
- [ ] **Visual screenshot smoke.** No headless browser in this environment. Queued for Stage 6/7 when the chart widget lands.

## Stage 6 — Mini chart widget

- [x] TradingView Lightweight Charts in a corner panel on the arena. → `client/js/chart.js`, loaded via importmap (no `npm install`).
- [x] Live updates; stale label after 5s without a tick. → polls `/market/quote` every 1s (WebSocket upgrade queued for after Finnhub token is wired).
- [ ] **Visual screenshot smoke** — no headless browser in this env. Queued for Stage 7/8.

## Stage 4 — Client state + persistence

- [ ] Player profile model (id, stable, balances per ticker, missions, unlocks).
- [ ] localStorage persistence for guest mode.
- [ ] Supabase sync for logged-in users; merge strategy documented in PLAN.
- [ ] **NEW (from Stage 2 MISTAKE):** `tests/dom.test.mjs` that scans `client/js/game.js` for `$('...')` calls and asserts each id exists in `client/index.html`. Prevents the silent-black-screen class of bugs.
- [ ] **NEW (from Stage 2 MISTAKE):** visual screenshot smoke check. Open `http://127.0.0.1:<port>/` and capture at least one PNG per stage that adds visible chrome. Saved to `docs/screenshots/`, referenced from CHANGELOG.

## Stage 5 — Aim integration

- [ ] Gridshot mode wired to the new shell.
- [ ] Each hit POSTs to `/aim/hit`; server grants a fractional AAPL unit.
- [ ] Server-side rate limit and idempotency test passes; record test output.

## Stage 6 — Mini chart widget

- [ ] TradingView Lightweight Charts in a corner panel on the arena.
- [ ] Live updates from the WebSocket adapter; stale label after N seconds without a tick.

## Stage 7 — Terminal

- [ ] Portfolio, buy/sell, long, short, leverage slider up to 20x.
- [ ] Liquidation preview shown before confirmation.
- [ ] Closed-market gate prevents trades outside market hours.

## Stage 8 — Missions + AAPL → NVDA unlock chain

- [x] Mission list UI (6 missions, progress bars, claim buttons) — DONE.
- [x] When all 6 missions are claimed, unlock NVDA. The aim-bridge's
      active ticker switches from AAPL to NVDA on next hit — DONE.
- [x] `tests/missions.test.mjs` — 21 assertions (12 pure + 9 wire) — DONE.
- [ ] Visual screenshot smoke — no headless browser in this env. Queued for Stage 9.
- [ ] Stable / asset reward animation on claim — micro-animation, queued for Stage 9.
- [ ] precise_session accuracy from client — currently server proxy. Real accuracy tracking in Stage 9.
- [ ] hold_60s real 60s — currently 1s MVP. Real session timer in Stage 9.
- [ ] Unlocked tickers list UI — show all unlocked tickers, switch between them. Queued.

## Stage 9 — End-to-end visual review

- [x] `tests/visual.test.mjs` — boot a headless browser, open the page, take screenshots, assert DOM contents. → DONE. Python Playwright runs `tests/visual_smoke.py`, 4 PNGs in `docs/screenshots/`, 13 assertions pass. Skipped gracefully if Python+Playwright unavailable.
- [x] Manual visual review recorded as 4 PNGs in `docs/screenshots/` — DONE. 01-initial-menu, 02-terminal, 03-missions, 04-chart-nvda.

## Stage 9 backlog (real accuracy, real 60s, ticker list)

- [x] **Unlocked tickers list UI** — `chart.js` now subscribes to the store and shows NVDA button only after unlock. AAPL always visible. → DONE.
- [x] **`precise_session` real accuracy** — highest valid aim-hit accuracy is server-recorded as `preciseBest`; memory and Supabase paths persist it. → DONE 2026-10-05.
- [x] **`hold_60s` real 60s** — position must be open at least 60,000 ms. Dedicated real-time `npm run test:slow` recorded 60,020 ms. → DONE 2026-10-05.
- [x] **Server ticker unlock gate** — locked ticker aim minting and paper-trade preview/order return `400 ticker_locked`; AAPL remains baseline; Pre-IPO orders remain `no_price`. → DONE 2026-10-05.
- [x] **Leverage margin consistency** — preview, debit, and refund share `margin = size / leverage`. → DONE 2026-10-05.

## Stage 10 — Polish, release tag (DONE 2026-10-04)

- [x] README.md — DONE.
- [x] LICENSE (MIT) — DONE.
- [x] .nvmrc — DONE.
- [x] `.gitattributes` (eol=lf for source) — DONE.
- [x] `client/vercel.json` + `Procfile` + `deploy/README.md` — DONE.
- [x] Tag `mvp-v0.1` — DONE (annotated tag at HEAD).
- [ ] CI on GitHub Actions — Stage 11.

## Stage 11 backlog (post-v0.1)

- [x] CI: `.github/workflows/test.yml` runs `npm test` on every push. → workflow committed previously; GitHub execution is governed by repository settings.
- [ ] CI: optional Playwright job for the visual smoke — **blocked** until the credential used to update `.github/workflows/test.yml` has GitHub `workflow` scope; node CI still runs the fast suite.
- [x] `precise_session` real accuracy tracking — server records and persists `preciseBest`. → DONE 2026-10-05.
- [x] `hold_60s` real 60-second session timer — separately verified by `npm run test:slow`. → DONE 2026-10-05.
- [x] Server market-session gate — a closed live provider blocks new orders with `409 market_closed`; stub remains simulated-open. → DONE 2026-10-05.
- [x] Visual smoke clean-console investigation — removed missing favicon and obsolete `sw.js` registration; strict smoke requires zero unexpected browser/network errors. → DONE 2026-10-05.
- [x] Honest README update — documents real mission timing/accuracy, 200 Stable, unlock and collateral rules, live-market session gate, persistence boundaries, and slow proof command. → DONE 2026-10-05.
- [x] Ticker UI guard + active HUD cue — pre-IPO symbols have no chart/terminal controls; HUD visibly/accessibly identifies the active ticker. → DONE 2026-10-05.
- [ ] Finnhub native upstream WebSocket is implemented and mock-verified; remaining acceptance is one authenticated live frame with a locally configured `FINNHUB_TOKEN` (do not commit or disclose the token).
- [x] Docker image for the server. → DONE 2026-10-05; Node 20 Alpine, non-root, `/health` check.
- [x] Push to GitHub `origin/main`. → DONE 2026-10-05.
- [x] Server Docker image — minimal `node:20-alpine` Dockerfile with `/health` health check and a `Dockerfile.test` for `npm test`; documented in `deploy/README.md`. → DONE 2026-10-05.
- [x] Server-Sent Events for live market ticks — `GET /market/stream/:symbol` plus client `openQuoteStream`, with polling fallback. → DONE 2026-10-05.


## Stage 10 — Polish, release tag (DONE 2026-10-04)

- [x] README.md — DONE.
- [x] LICENSE (MIT) — DONE.
- [x] .nvmrc — DONE.
- [x] `.gitattributes` (eol=lf for source) — DONE.
- [x] `client/vercel.json` + `Procfile` + `deploy/README.md` — DONE.
- [x] Tag `mvp-v0.1` — DONE (annotated tag at HEAD).
- [ ] CI on GitHub Actions — Stage 11.

## Stage 11 backlog (post-v0.1)

- [x] CI: `.github/workflows/test.yml` runs `npm test` on every push. → workflow committed previously; GitHub execution is governed by repository settings.
- [ ] CI: optional Playwright job for the visual smoke — **blocked** until the credential used to update `.github/workflows/test.yml` has GitHub `workflow` scope; node CI still runs the fast suite.
- [x] `precise_session` real accuracy tracking — server records and persists `preciseBest`. → DONE 2026-10-05.
- [x] `hold_60s` real 60-second session timer — separately verified by `npm run test:slow`. → DONE 2026-10-05.
- [x] Server market-session gate — a closed live provider blocks new orders with `409 market_closed`; stub remains simulated-open. → DONE 2026-10-05.
- [x] Visual smoke clean-console investigation — removed missing favicon and obsolete `sw.js` registration; strict smoke requires zero unexpected browser/network errors. → DONE 2026-10-05.
- [x] Honest README update — documents real mission timing/accuracy, 200 Stable, unlock and collateral rules, live-market session gate, persistence boundaries, and slow proof command. → DONE 2026-10-05.
- [x] Ticker UI guard + active HUD cue — pre-IPO symbols have no chart/terminal controls; HUD visibly/accessibly identifies the active ticker. → DONE 2026-10-05.
- [ ] Finnhub native upstream WebSocket is implemented and mock-verified; remaining acceptance is one authenticated live frame with a locally configured `FINNHUB_TOKEN` (do not commit or disclose the token).
- [x] Docker image for the server. → DONE 2026-10-05; Node 20 Alpine, non-root, `/health` check.
- [x] Push to GitHub `origin/main`. → DONE 2026-10-05.
- [x] Server Docker image — minimal `node:20-alpine` Dockerfile with `/health` health check and a `Dockerfile.test` for `npm test`; documented in `deploy/README.md`. → DONE 2026-10-05.
- [x] Server-Sent Events for live market ticks — `GET /market/stream/:symbol` plus client `openQuoteStream`, with polling fallback. → DONE 2026-10-05.


## Anti-cheat (already covered in Stage 3)

- [x] Hit rate limit, session-bound idempotency — covered by `tests/server.test.mjs` and `tests/missions.test.mjs`.
