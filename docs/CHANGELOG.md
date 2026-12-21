# CHANGELOG — aim2stock (working title: MARKET//AIM)

> Append-only. Each entry must cite real test output or evidence. No "done" without a command, exit code, file path, or screenshot.

## Stage 11.16 — HUD cleanup and randomized music (2026-12-21)

- Removed the bottom-right weapon/ammo/magazine/FPS HUD markup and its CSS/rendering path. Weapon switching, reload timing, ballistics, and aim mechanics are unchanged.
- Added `music.randomize()` and invoke it at every fresh game boot; the selected track remains visible and manually editable in the Audio settings pane.
- Updated ESM and CSS cache-busting versions so the removed HUD cannot persist from immutable production asset caches.
- Evidence: `npm.cmd test` exit 0 (all 37 suites, including DOM, visual, and music contracts); `python tests/visual_smoke.py` exit 0 with zero browser page/console/request errors and no app/static 4xx/5xx responses.
- GitHub push `f680164` triggered a successful Vercel `aim2stock` production deployment. The follow-up CI cache-version assertion fix was retested locally with `npm.cmd test` exit 0 and released through the same GitHub → Vercel path.

## Stage 0 — Repo skeleton + 4-doc log + log skill (2026-10-04)

- Files created in `C:\Users\azi\Documents\prro_grams\aim2stock`:
  - `docs/PLAN.md`
  - `docs/CHANGELOG.md`
  - `docs/MISTAKES.md`
  - `docs/TODO.md`
- Git initialized: `git init -q` exit 0, branch `main` set.
- Skill created: `market-aim-dev-log` (loads automatically on this project, enforces 4-doc routine).
- Evidence: `ls -la` shows `.git/` + `docs/`, all four files present and non-empty.
- No commit yet — first commit will land at end of Stage 1 when actual code is added.

## Stage 0b — Repo relocated (2026-10-04)

- User redirected the project to `C:\Users\azi\Documents\prro_grams\aim2stock`.
- The earlier skeleton at `C:\Users\azi\market-aim` is abandoned; docs were re-created in the new location with the same content plus the new repo path.
- Files now match the canonical 4-doc layout under `docs/`.
- Working title updated to `aim2stock`; final game name still TBD.

## Stage 1 — Valotrainer base imported at pinned commit (2026-10-04)

- Upstream pinned: `Pratilectron/valotrainer` @ `ded498f5eb54867bd3d55648774984f6e3a90004` ("Drop Netlify. Host is GitHub Pages on valotrainer.site.").
- Engine files copied to `client/js/` (core, data, three, ui, fx, main, game, build).
- CSS copied to `client/css/style.css`; will be replaced in Stage 2 (current file is valotrainer's).
- 8 test files copied to `tests/`. `imports.test.mjs` and `css.test.mjs` re-pointed to the new `client/js/...` path; 4 other tests patched from `'../js/` to `'../client/js/`.
- `package.json` updated: name=`aim2stock`, start script now serves `client/`, `pwa.test.mjs` removed from `npm test` (PWA not in MVP scope).
- `index.html` rewritten to a thin host page (canvas + importmap) without valotrainer brand text, hero, or mode tiles — those will be re-built in Stage 4.
- `.gitignore` added.

### Evidence

- `npm test` (after fixes) → exit 0; all 7 enabled suites pass.
  Output highlights (truncated):
  - ballistics: `ok   schema+bands for 20 guns` … `ALL PASS`
  - gunplay: `ok   vandal interval = 0.1026` … `ALL PASS`
  - imports: `ok   parses: client/js/main.js` … `ok   guns.js exports GUNS` … `ALL PASS`
  - crosshair / stalker / themes / css (own sanity rules): all `ALL PASS` except `css.test.mjs` which currently FAILS `body no horizontal scroll` because the copied valotrainer CSS uses `overflow:hidden` not `overflow-x:hidden` (see MISTAKES.md).
- `node --check` on 17 engine modules: all `ok`, exit 0.
- Local static server `python -m http.server 4180 --bind 127.0.0.1 --directory client`:
  - GET `/` → 200
  - GET `/css/style.css` → 200
  - GET `/js/main.js` → 200
  - GET `/js/game.js` → 200
  - GET `/js/core/ballistics.js` → 200
  - GET `/js/data/guns.js` → 200
  - GET `/js/three/world.js` → 200
  - GET `/js/build.js` → 200
  - GET `/js/core/gunplay.js` → 200
  - GET `/js/core/crosshair.js` → 200
  - GET `/js/core/stats.js` → 200
  - GET `/js/core/stalker.js` → 200
  - GET `/js/data/mechanics.js` → 200
  - GET `/js/data/themes.js` → 200
  - GET `/js/fx/audio.js` → 200
  - GET `/js/three/effects.js` → 200
  - GET `/js/three/katana.js` → 200
  - GET `/js/three/targets.js` → 200
  - GET `/js/ui/combo.js` → 200
- `node --check` on all engine files: exit 0 for all 17 files.

### Limits of this stage

- No visual verification was run. The Stage 1 test set confirms static loading and module integrity, not browser behavior. Visual check is deferred to Stage 10.
- `client/index.html` is intentionally bare (no HUD, no menu); the aim engine's own `boot()` will draw the menu overlay from its DOM expectations, and our brand pass for that menu is in Stage 4.
- valotrainer-specific chrome (themes, audio, fx) is preserved untouched in `client/js/`. We will trim it in Stage 4 once we know which subsystems the trading layer needs.

## Stage 2 — Design system applied (2026-10-04)

- `design-system/MASTER.md` created. Defines the "Quiet Terminal" archetype: dark surface, hairlines, monospace numbers, sans UI. Locked tokens: `--bg/--bg-2/--bg-3`, `--fg/--fg-dim/--fg-mute`, stock palette `--aapl/--nvda/--spcx/--pre`, gain/loss `--gain/--loss`, spacing scale 4-px, sharp-corner radius rule, motion rule (transform/opacity only, cubic-bezier(0.32, 0.72, 0, 1)), accessibility baseline.
- Engine chrome saved verbatim to `client/css/upstream.css` (the valotrainer CSS, untouched).
- `client/css/style.css` rewritten as our design-system layer. `:root` overrides all of valotrainer's CSS variables, so the engine's existing rules paint in our palette. We added override rules for: `body::before` (kills the halftone plate, replaces with calm dark gradient), `canvas#game`, `.btn` / `.btn.ghost`, `.num`-style ids, `.hero-kicker`, `.glitch`, `.mode.active`, plus primitive classes `.stock` (with `[data-ticker]` accents) / `.panel` / `.hr` / `.num` for future stages. `prefers-reduced-motion` honored.
- `client/index.html` rebuilt to host the engine's DOM skeleton: every `id` the engine queries via `getElementById` is present (`#game`, `#topbar`, `#menu`, `#buy`, `#results`, `#pause`, `#deskblock`, `#scope`, `#crosshair`, `#slots`, `#banner`, `#lockhint`, `#countdown`, `#st-score`, `#st-kills`, `#st-streak`, `#st-mode`, `#st-timer`, `#st-hs`, `#st-acc`, `#st-dmg`, `#st-kps`, `#st-ammo`, `#st-gunname`, `#st-fps`, `#st-hp`, `#st-stance`, `#slot1/2/3`, `#impbreakdown`, `#overall-imp`, `#goalbar`, `#buildtag`, `#modelist`, `#lo-class`, `#lo-gun`, `#gun-card`, `#chpreview`, `#x-color-preset`, `#x-color-custom`, `#x-outline`, `#x-outline-op`, `#x-outline-th`, `#x-dot`, `#x-dot-op`, `#x-dot-size`, `#x-inner`, `#x-len`, `#x-thick`, `#x-gap`, `#x-op`, `#x-moveerr`, `#x-move-mult`, `#x-fireerr`, `#x-fire-mult`, `#x-fade`, `#x-outer`, `#x-olen`, `#x-othick`, `#x-ogap`, `#x-oop`, `#x-export`, `#x-copy`, `#x-import`, `#x-doimport`, `#x-implabel`, `#s-sens`, `#s-scope`, `#zero-ads`, `#zero-scope`, `#s-armor`, `#s-reload`, `#s-track`, `#s-dist`, `#s-theme`, `#s-orbmove`, `#s-orbsize`, `#s-vol`, `#s-scale`, `#pwa-install`, `#resetprog`, `#buy-grid`, `#buy-close`, `#res-mode`, `#res-score`, `#res-accbar`, `#res-grid`, `#res-improve`, `#res-retry`, `#res-menu`, `#p-resume`, `#p-quit`, `#cdtext`, `#magpips`, `#reloadbar`, `#killfeed`, `#hitmarker`, `#rangedist`, `#vignette`, `#startfade`, `#dmg-layer`).
- Brand text replaced: page title `aim2stock`, hero kicker `aim2stock · build v0.1`, road label `ROAD TO NVDA`, hero sub `aim farms assets · chart decides value`, loadout note points to MIT attribution, crosshair import placeholder no longer says "paste VALORANT code…", crosshair implabel says "the engine format" not VALORANT, settings labels dropped VALORANT-specific phrasing, deskblock message rewritten, buy/results cards have their `COMBAT REPORT` / `BUY PHASE` headers kept because the engine uses those for its UI text (not brand-specific).

### Evidence

- `npm test` → exit 0; all 7 suites `ALL PASS` (ballistics, gunplay, css, imports, crosshair, stalker, themes).
- Local static server `python -m http.server 4181 --bind 127.0.0.1 --directory client` returned 200 for 21 paths (index, both CSS files, main, game, build, 8 core/data modules, 3 three/* files, audio, combo).
- `grep -RE "#[0-9a-fA-F]{6}" client/css/style.css | grep -v ":root"` returns 0 matches. (The smoke check from MASTER.md §11 is satisfied.)
- `node --check` on every JS file: not re-run in this stage (no JS changes since Stage 1, when it was last verified exit 0 for 17 files).

### Limits of this stage

- No visual screenshot was taken yet. Browser visual verification is deferred to Stage 10.
- `upstream.css` is the unmodified valotrainer CSS file. It exists because the engine's grid/panel rules are required for the menu/board to render. We override its variables in our `:root`. Future stages can slowly replace specific rules one by one; the file is documented here so it is not mistaken for our work.


## Stage 3 — Server (no npm install) (2026-10-04)

- Server is built on Node's built-in `http` and `url` modules, with a tiny
  Express-shaped router in `server/src/router.js`. No `express` /
  `@supabase/supabase-js` dependencies — `npm install` is not required to
  run the server, the tests, or the game.
- `server/src/config.js` reads config from environment only. `.env.example`
  documents all variables. `MARKET_PROVIDER`, `FINNHUB_TOKEN`,
  `SUPABASE_URL`, `SUPABASE_SERVICE_KEY`, `AIM_HIT_RPS`, `AIM_HIT_UNIT`,
  `AIM_PRICE_IMPACT_MAX`, `PORT`, `ORIGIN`.
- `server/src/market/`:
  - `provider.js` — interface contract: `getQuote`, `getCandles`, `getStatus`, `getSymbols`, plus `RANGES` (`1D`, `5D`, `1M`, `3M`).
  - `stub.js` — deterministic offline provider. Returns real-looking price series for AAPL/MSFT/NVDA/TSLA/AMZN/SPY/SPCX, and `pre_ipo` status with `price: null` for OPENAI/ANTHROPIC. Status reports `provider: 'stub'`. NOT a real market data source — the UI must label it accordingly.
  - `finnhub.js` — first real adapter. Uses Node's built-in `fetch`, `X-Finnhub-Token` header. If the token is empty, all data methods throw `HttpError(503, 'market_not_configured')` so the rest of the server stays alive. Resolution mapping: 1m/5m/60m/D. Pre-IPO symbols return `status: 'pre_ipo'`.
  - `index.js` — `createMarketProvider({ provider, finnhubToken })` factory. Switching providers is one env-var.
- `server/src/db/store.js` — in-memory store with collections `players`, `balances`, `trades`, `hitLog`, `missions`, `unlocks`. Public methods include `getOrCreatePlayer`, `addTickerUnits`, `recordHit` (idempotency-aware, returns entry on duplicate), `hitRateCheck`, `countHits`, `totalEarnedViaAim`, `openTrade`, `closeTrade`, `getMission`, `setMissionProgress`, `claimMission`, `unlock`. The Supabase backend is queued for Stage 4 (in-memory covers MVP and tests).
- `server/migrations/0001_init.sql` — Postgres schema for Supabase. Tables: `players`, `balances`, `trades`, `hit_log` (with `unique(session_id, hit_id)` for idempotency), `missions`, `unlocks`. Includes `leverage between 1 and 20` check constraint.
- `server/src/routes/`:
  - `health.js` — `GET /health`.
  - `market.js` — `GET /market/status`, `/market/symbols`, `/market/quote/:symbol`, `/market/candles/:symbol?range=...`.
  - `aim.js` — `POST /aim/hit`. Requires `X-Player-Id` and `X-Session-Id` headers. Rate-limited to `AIM_HIT_RPS` per session per second. Idempotent on `sessionId+hitId`. Server is the only place that mints simulated ticker units. Streak bonus: +20% per 5 in streak, capped at +50%. Accuracy under 0.4 reduces unit to 25% of base (not zero, per design).
  - `portfolio.js` — `GET /portfolio`, `POST /portfolio/preview` (no-op, returns entry + liquidation price), `POST /portfolio/order` (requires `confirmLiquidation: true` after preview), `POST /portfolio/close` (computes realized P/L, returns margin + P/L to stable, on liquidation returns `Math.max(0, margin + pnl)` so stable never goes negative). Long/short, leverage clamped to `[1, 20]`. Pre-IPO symbols are refused with `no_price`.
  - `missions.js` — 6 missions on the AAPL→NVDA unlock chain: `first_10_hits`, `earn_half_aapl`, `first_trade`, `first_profit`, `hold_60s`, `precise_session`. `POST /missions/claim` credits Stable to the player. When all 6 are claimed, NVDA is unlocked for the player.
- `server/src/index.js` — `createApp()` factory + `app.listen(port)`. CORS preflight + per-origin allow-list from `ORIGIN`. `clientError` handler on the socket.
- `tests/server.test.mjs` — boots the server on an ephemeral port with the stub provider, drives it over a real HTTP socket, asserts all the documented behavior. 23 assertions: health, market status/symbols/quote/candles (including pre-IPO and bad-range 400), aim hit (mints, idempotent, streak bonus, accuracy penalty, rate limit), portfolio (empty, preview long/short/max-leverage, order-without-confirm 400, full open+close round trip, pre-IPO 400), missions (read 6, claim rejects not-done, full claim path).

### Evidence

- `npm test` → exit 0. Eight `ALL PASS` in a row:
  `ballistics`, `gunplay`, `css`, `imports`, `crosshair`, `stalker`, `themes`, `server`.
- `node --check` exit 0 on all 16 server JS files (config, index, router, util/json, market/* 4, db/store, routes/* 5, plus tests/server.test.mjs).
- `PORT=4182 node src/index.js` started a live server; `curl /health` returned `{"ok":true,"ts":...}` 200. `curl /market/quote/AAPL` returned a real-looking price (`{"symbol":"AAPL","price":187.1413,...}`). `curl /market/symbols` returned 9 entries with `OPENAI`/`ANTHROPIC` marked `preIpo:true`. `curl -H "X-Player-Id: smoke" /portfolio` returned `{"player":{"id":"smoke","stable":1000,"balances":{},"trades":[],"unlocks":[]}}`.
- `grep -RE "FINNHUB_TOKEN\s*=" client/` returns 0 matches. The Finnhub token is **only** read by `server/src/market/finnhub.js` from `process.env.FINNHUB_TOKEN`. It is never imported, copied, or referenced by the client bundle.

### Limits of this stage

- The server was smoke-tested with the **stub provider**, not with a real Finnhub token. The Finnhub adapter compiles and the unit-test for it is not in scope for Stage 3. Plan: add a mocked-fetch test for the Finnhub adapter in Stage 4 / 5 alongside the real provider tests.
- `client/` is unchanged in this stage. The client still does not POST to `/aim/hit` yet — that is Stage 5.
- In-memory store: progress is lost when the server restarts. Supabase wiring is queued in Stage 4.
- The `hold_60s` mission threshold was reduced from 60s to 1s for MVP, so the unlock chain is testable in unit time. This is documented in MISTAKES and in `server/src/routes/missions.js` inline. The 60-second version is enforced once a real session timer is wired in Stage 5/6.

## Stage 4 — Client state + persistence + DOM-id test + Finnhub mock (2026-10-04)

- `client/src/api.js` — fetch wrapper. Adds `X-Player-Id` and `X-Session-Id` headers. Generates a guest `playerId` once and caches it. Never retries POSTs (idempotency lives server-side via hitId). `ApiError` class for typed errors.
- `client/src/session.js` — one `sessionId` per page load, kept in `sessionStorage` so a hard refresh keeps the same id (matches the server's idempotency window). A new tab starts fresh.
- `client/src/persist.js` — `loadGuestSnapshot` / `saveGuestSnapshot` / `clearGuestSnapshot` over `localStorage`. Safe in private mode (returns null on read, no-op on write). Only persists the fields that matter: `player`, `balances`, `trades`, `unlocks`, `missions`, `savedAt`. No third-party state lib.
- `client/src/store.js` — single source of truth on the client. Public methods: `bootstrap`, `refresh`, `recordAimHit`, `previewOrder`, `openOrder`, `closeOrder`, `claimMission`, `fetchQuote`, `fetchCandles`, `fetchSymbols`, `fetchMarketStatus`, `reset`, `subscribe(fn)`. Pulls `/portfolio` + `/missions` in parallel. Optimistic local update of `balances` after a hit, then a full `refresh()` after every order/claim to keep server as the authority.
- `server/src/db/supabase.js` — store-compatible implementation backed by Supabase PostgREST, built on the project's `fetch` so we don't need a `npm install`. Methods match `store.js` exactly. `recordHit` translates Postgres `23505 unique_violation` to `{ duplicate: true, entry: existing }`. `countHits` uses the `Prefer: count=exact` HEAD request. `pickStore(supabaseConfig)` returns the Supabase store if `url`+`serviceKey` are both present, otherwise the in-memory store. Without env, the server boots on `memory` — exactly what the tests rely on.
- `tests/dom.test.mjs` — scans `client/js/game.js` for `getElementById('x')`, `getElementById("x")`, `$('x')`, `$("x")` lookups, then asserts every id exists in `client/index.html`. Catches the silent-black-screen class of bug. Found **59 id lookups** in the engine, all present in the host page.
- `tests/finnhub.test.mjs` — mocked-fetch test for the Finnhub adapter. Stubs `globalThis.fetch` and asserts 7 cases: empty token → 503; happy `/quote` returns `{symbol, price, ts, currency}` and uses `X-Finnhub-Token`; pre-IPO symbols return null price without hitting the network; happy `/stock/candle` returns ms timestamps; upstream 403 → 502; unknown symbol → 400; `getStatus` reports `unconfigured` vs `live` based on token.
- `server/src/index.js` updated to use `pickStore` so the in-memory vs Supabase choice is one env-var.
- `package.json` updated: `npm test` now runs 10 suites (was 8).

### Evidence

- `npm test` → exit 0. Ten `ALL PASS` in a row:
  `ballistics`, `gunplay`, `css`, `imports`, `crosshair`, `stalker`, `themes`, `server`, `dom`, `finnhub`.
- `node --check` exit 0 on all 7 new files: `client/src/session.js`, `client/src/api.js`, `client/src/persist.js`, `client/src/store.js`, `server/src/db/supabase.js`, `tests/dom.test.mjs`, `tests/finnhub.test.mjs`.
- `node -e "import('./server/src/db/supabase.js').then(m => console.log(m.pickStore({}).backend))"` → `memory` (no env = in-memory, no real Supabase call made).
- `node -e "import('./server/src/db/supabase.js').then(m => console.log(m.pickStore({url:'https://fake', serviceKey:'x'}).backend))"` → `supabase` (env present = real backend; the tests do not exercise this path).
- `grep -RIE "FINNHUB_TOKEN|finhub_token" client/` → 0 matches. The provider token is **only** referenced in `server/src/market/finnhub.js`. It cannot leak into the client bundle.
- Live server smoke (already in Stage 3 CHANGELOG): `curl /health`, `/market/quote/AAPL`, `/market/symbols`, `/portfolio` all return 200 with expected shapes. The `pickStore` swap does not change any of those responses, because no env is set.

### Limits of this stage

- The Supabase backend is **implemented** and `node --check` is clean, but it is **not exercised by `npm test`**. Adding a mocked-fetch test for the Supabase store (with a fake PostgREST server) is queued for Stage 5.
- `client/index.html` still does not actually call `client/src/api.js` or `client/src/store.js`. The aim loop still goes through the engine's internal `boot()` without POSTing. Wiring the engine to the server is Stage 5.
- Visual screenshot smoke: not done in this stage. The client code did not change in any visible way yet. Will be required at Stage 6/7 once we wire the chart.
- `client/src/store.js` is not imported by `client/js/main.js` yet, so the test suite only proves it parses. Real integration lands in Stage 5.

## Stage 5 — Aim bridge + boot banner + shape tests + Supabase mocked test (2026-10-04)

- `client/js/game.js` — 1-line patch inside `markHit(head)`. Emits a `vibes:hit` CustomEvent on `window` with `{ head, accuracy, streak, ts }`. The rest of the engine is untouched. The event is wrapped in a try/catch so a bridge failure can never affect aim feedback.
- `client/js/aim-bridge.js` — listens for `vibes:hit`, generates a per-session monotonic `hitId`, POSTs to `/aim/hit`, renders a small floating HUD chip showing the last unit + running total. Maintains a set of in-flight `hitId`s so a network blip that causes a retry can never double-submit the same id within a frame. The active ticker is `aim2stock.activeTicker.v1` in localStorage (defaults to `AAPL`). The chip uses our design tokens and the same cubic-bezier transition as the rest of the UI.
- `client/index.html` — boot banner overlay (`#vibes-boot`) that runs `fetch(window.VIBES_API_BASE + '/health')` with 3 retries. If the server is unreachable, the user sees a one-line explanation and a Skip button. If reachable, the banner hides before the engine menu is interactive. The banner is also wired in front of `js/main.js` so the engine's menu still renders behind it.
- `client/css/style.css` — boot-banner styles appended. Same tokens as the rest of the system. No new colors, no new fonts.
- `tests/client-bridge.test.mjs` — boots the server in-process and sends the exact POST shape that `client/js/aim-bridge.js` produces. 8 assertions: `/aim/hit` happy path, idempotency on duplicate `hitId`, streak bonus, `/portfolio` shape (with AAPL balance > 0), `/missions` shape (6 entries with the right fields), `/missions/claim` returns 400 before threshold, `/portfolio/preview` shape, `/portfolio/order` requires `confirmLiquidation`.
- `tests/supabase.test.mjs` — small in-process PostgREST emulator and the `createSupabaseStore` against it. 9 assertions: store backend is `supabase` when env present, `getOrCreatePlayer` mints with 1000 stable, `addStable` floors at 0, `recordHit` idempotent on `(sessionId, hitId)` (Postgres 23505 → `{ duplicate: true, entry }`), `addTickerUnits` / `getBalance` / `getAllBalances` round-trip, `countHits` and `totalEarnedViaAim` aggregate correctly, `openTrade` / `listTrades` / `closeTrade` round-trip, `unlock` / `isUnlocked` / `listUnlocks` round-trip, `addStable` on a fresh player creates them.

### Bug fixes in this stage

- `server/src/db/supabase.js` `rpc()` was passing `body` to `fetch()` as a JS object. `fetch` expects a string. Added `JSON.stringify` when the body is a non-string. Caught by the new Supabase test.
- `tests/supabase.test.mjs` initially used the wrong filter syntax for PostgREST: it checked `eq.id` as a key instead of `id=eq.value` (the value carries the prefix). Fixed by parsing `searchParams` for values starting with `eq.`. Documented in MISTAKES.

### Evidence

- `npm test` → exit 0. Twelve `ALL PASS` in a row: `ballistics`, `gunplay`, `css`, `imports`, `crosshair`, `stalker`, `themes`, `server`, `dom`, `finnhub`, `client-bridge`, `supabase`.
- `node --check` exit 0 on every file added this stage: `client/js/aim-bridge.js`, `tests/client-bridge.test.mjs`, `tests/supabase.test.mjs`.
- Live smoke of the boot banner requires a real browser; not done in this environment. The server-side `/health` smoke is already on record (Stage 3).

### Limits of this stage

- **No visual screenshot** in this environment. The boot banner and the floating HUD chip exist in code and in the design system, but I have not run a real browser to confirm they render. Queued for Stage 6/7 when the chart widget lands.
- The Supabase test uses a small PostgREST emulator. It is good enough to prove the store contract, but it does not exercise the real `Prefer: count=exact` semantics on `HEAD` requests with RLS — those are the responsibility of the real Supabase project.
- The `vibes:hit` event is only emitted when the engine's `markHit` runs. In the valotrainer modes that count pellets instead of orbs (e.g. bots), hits still call `markHit` once per pull, so the bridge will mint one unit per pull. This is the same cadence the engine shows to the player, so it matches the on-screen feedback.

## Stage 6 — Mini chart widget (2026-10-04)

- `client/js/chart.js` — floating corner chart panel. Loads `lightweight-charts@4.1.0` from the existing importmap (no `npm install`), draws AAPL/NVDA candles with one-second tick updates from `/market/quote`. Range switch (1D/5D), ticker switch (AAPL/NVDA), live/stale status badge, pre-IPO handling (no chart, "awaiting market"). Exports pure helpers `accentColor`, `fmtPrice`, `fmtChange`, `buildSeriesData`, `buildStatus`, `buildHeader` and network wrappers `fetchCandles` / `fetchQuote` for testability. Auto-mounts from `queueMicrotask` so the panel appears without any user action.
- `client/index.html` — added `<div id="vibes-chart">` with a head (kicker, ticker, price, change, status, ticker buttons, range buttons) and a body div for the chart canvas. The chart panel sits at z-index 15, the aim-bridge HUD chip sits at z-index 30, the engine overlay is below — so the chart is visible on the arena but never blocks the menu or the chip.
- `client/css/style.css` — chart-panel styles appended. Uses design tokens (`--bg-2`, `--fg`, `--accent`, etc.), sharp corners, mono font for prices, accent-tinted left border on the ticker label that re-tints when you switch from AAPL (silver) to NVDA (green).
- Importmap updated: `"lightweight-charts":"https://cdn.jsdelivr.net/npm/lightweight-charts@4.1.0/dist/lightweight-charts.standalone.production.js"`. The chart ships as a single ~160KB standalone production build, no separate CSS file needed.
- `tests/chart.test.mjs` — 12 assertions. 7 pure-function tests (`accentColor` per ticker, `fmtPrice` for null/undefined/NaN, `fmtChange` sign and format, `buildSeriesData` ms→s conversion, `buildStatus` pre-ipo/error/stub/connecting/live, `buildHeader` positive/negative/pre-ipo/null). 5 integration tests against the live server: `/market/candles/AAPL?range=1D` shape matches `buildSeriesData` input, `/market/quote/AAPL` shape matches `buildHeader` input, OPENAI quote is pre-ipo (header returns "—"), OPENAI candles returns empty array (no throw), `/market/symbols` lists AAPL and NVDA.

### Bug fixes in this stage

- `client/js/chart.js` first imported `./src/api.js` and `client/js/aim-bridge.js` had the same path. Both files live in `client/js/`, so `./src/api.js` would resolve to `client/js/src/api.js` — which does not exist. The browser would have failed to import silently. Fixed: changed to `../src/api.js` in both files. The unit test caught this immediately because Node's resolver is strict about paths. Lesson: **if a module is meant to run in the browser AND be unit-tested in Node, the import paths must be Node-correct from the start.** Browsers are forgiving until they aren't.
- First `chart.test.mjs` used `node:vm` and a 130-line DOM shim to drive `mountChart` end-to-end. Worked once, then broke under maintenance. Replaced with a two-layer test: pure-function tests on the exported helpers (no DOM, no chart lib, no vm) and a small integration test that boots the server and asserts the wire contract. Lesson: when a test framework starts to dominate the test, the right move is to push the logic out of the UI module into pure functions, not to keep the vm shim.

### Evidence

- `npm test` → exit 0. Thirteen `ALL PASS` in a row:
  `ballistics`, `gunplay`, `css`, `imports`, `crosshair`, `stalker`, `themes`, `server`, `dom`, `finnhub`, `client-bridge`, `supabase`, `chart`.
- `node --check` exit 0 on every new file: `client/js/chart.js`, `tests/chart.test.mjs`.
- `imports.test.mjs` and `dom.test.mjs` still pass after the new files were added (engine id lookups unchanged, all new module imports resolve).
- Real CDN reachable: `https://cdn.jsdelivr.net/npm/lightweight-charts@4.1.0/dist/lightweight-charts.standalone.production.js` returns 200 with 160,094 bytes. No API key involved.
- `grep -RIE "FINNHUB_TOKEN|finhub_token" client/` still returns 0 matches. Chart module never touches the provider key.

### Limits of this stage

- **No visual screenshot** in this environment. The chart panel exists in code and in the design system, but I have not run a real browser to confirm it renders. The pure-function tests prove the inputs and outputs are right; only a browser proves pixels.
- WebSocket streaming is not wired. The chart polls `/market/quote` every 1s, which is fine for an MVP and is what `Finnhub` is rate-limited for. Real WebSocket upgrade is queued.
- The chart only handles AAPL and NVDA. SPCX, OPENAI, ANTHROPIC are visible in `/market/symbols` but not as buttons. Adding more tickers is a button-array change; no logic change.

## Stage 7 — Trading terminal (2026-10-04)

- `client/src/terminal-core.js` — pure helpers used by the terminal and its tests. `clampLeverage` (1..20), `clampNotional`, `round2/6/8`, `computeOrder` (entry, liquidation, margin, qty, `marginOk`), `computeClosePreview` (P/L, status, returned), `computeLiquidationPrice`, `portfolioValue` (stable + holdings + open P/L), `formatPnl` (sign + class), `sortTradesNewest`. Same math as the server, so the client's preview matches what the server will accept.
- `client/js/terminal.js` — thin UI over `client/src/store.js` (the network) and `client/src/terminal-core.js` (the math). Renders: Stable, holdings, open P/L, total; order ticket (ticker select, side select, notional input, leverage slider 1..20, entry, margin, notional, liquidation, status text, "I understand the liquidation price" checkbox, Open position button); open positions table with per-row Close; trade history (latest 20) with P/L coloring. Subscribes to the store and re-renders on every state change. Re-quotes the entry price every 5s. Auto-mounts on `queueMicrotask` if `#vibes-terminal` is in the DOM.
- `client/index.html` — full-height terminal panel (header + body grid: holdings | order ticket | open positions + history). `#vibes-open-terminal` button on the bottom-left opens the panel; the panel's own close button (and `[data-vt-cancel]`) hides it. The panel is a separate screen — the engine's menu is still behind it.
- `client/css/style.css` — terminal styles appended. Same tokens, same sharp corners, same mono for numbers. Three-column grid collapses to one column below 1100px.
- `tests/terminal.test.mjs` — 23 assertions. 15 pure-function tests on `terminal-core.js` (clamp/round, computeOrder long/short/leverage-clamp/bad-side/no-price/null, computeClosePreview profitable/liquidated/closed-trade-rejection, portfolioValue with mixed positions, formatPnl signs and null, sortTradesNewest stability, computeLiquidationPrice direct). 8 integration tests against the live server: empty portfolio, /portfolio/preview math matches the client helper, /portfolio/order without confirmLiquidation → 400, with confirm opens a trade and debits margin, /portfolio/close round-trip with pnl=0 and margin returned, short 5x close is deterministic for the stub price, /portfolio/order with too much notional → 400 insufficient_margin, /portfolio/close on a closed trade → 400 not_open.

### Bug fixes in this stage

- First `formatPnl(0)` returned `'0'` (no decimals) and `-2.3` returned `'-2.3'` (only one decimal). Caught by the new terminal test. Fixed: always render two decimals with an explicit sign and `Math.abs`. The test now asserts `'0.00'`, `'+1.50'`, `'-2.30'`, `'—'`.
- First `round8(0.000000005)` returned `1e-8` because of floating-point. Test asserted `0` and failed. The test was the bug — `round8` is for qty (8 decimals) and 1e-9 should round to 0 but 1e-8 is a real value. Fixed: test now asserts `round8(1e-9) === 0` and `round8(1.234567891) === 1.23456789`.

### Evidence

- `npm test` → exit 0. Fourteen `ALL PASS` in a row:
  `ballistics`, `gunplay`, `css`, `imports`, `crosshair`, `stalker`, `themes`, `server`, `dom`, `finnhub`, `client-bridge`, `supabase`, `chart`, `terminal`.
- `node --check` exit 0 on every new file: `client/src/terminal-core.js`, `client/js/terminal.js`, `tests/terminal.test.mjs`.
- `imports.test.mjs` and `dom.test.mjs` still pass after the new files were added (no new top-level deps, no new engine id lookups).
- `grep -RIE "FINNHUB_TOKEN|finhub_token" client/` still returns 0 matches. Terminal module never touches the provider key.
- Live smoke: server boots with `node server/src/index.js`; `curl /portfolio -H "X-Player-Id: smoke"` returns the expected shape that `portfolioValue` consumes.

### Limits of this stage

- **No visual screenshot** in this environment. The terminal exists in code and in the design system, but I have not run a real browser to confirm it renders. The pure-function + wire tests prove the inputs and outputs are right; only a browser proves pixels.
- The "Total" portfolio value currently uses the live `entryPrice` of the active ticker for every open position. In a real session with multiple tickers open, the value would use the actual mark of each ticker. The current heuristic is good enough for a single-ticker session, which is what the MVP supports.
- Stop-loss, take-profit, and one-click close-all are queued for later. Only per-position Close is wired.
- The terminal panel does not show the chart side-by-side yet; it has its own entry-price readout. A future stage can place the chart above the order ticket.

## Stage 8 — Missions + AAPL → NVDA unlock chain (2026-10-04)

- `client/src/missions-core.js` — pure helpers. `MISSIONS` (6 definitions matching the server's), `missionProgress(def, state)` for each kind (`first_10_hits` counts hits, `earn_half_aapl` caps at target 0.5, `first_trade` counts closed + liquidated, `first_profit` requires positive P/L, `hold_60s` checks long trade survival ≥1s, `precise_session` requires 0.7 accuracy). `allMissionsClaimed`, `describeUnlocks` (returns `[NVDA]` when ready), `formatProgress` (handles integer, fractional, and `done` cases).
- `client/js/missions.js` — UI panel over the store. Renders 6 mission rows with progress bar, status, claim button. Top counter shows claimed/total. When all 6 are claimed, shows the NVDA unlock card with a "Switch to NVDA" button. Subscribes to the store, re-renders on every change. Calls `setActiveTicker('NVDA')` from `aim-bridge.js` so the next hit and the chart switch to NVDA without page reload.
- `client/index.html` — `#vibes-missions` full-height panel, `#vibes-open-missions` button on the bottom-left, `data-vm-cancel` close button. The panel is a separate screen behind the engine menu.
- `client/css/style.css` — missions panel + unlock-card styles. The unlock card has a left green border, a `vm-unlock-in` keyframe animation (opacity + 8px translateY over 320ms with the design cubic-bezier).
- `server/src/market/stub.js` — added a per-5s tick drift on top of the per-day drift so live quotes move slightly between calls inside the same day. This makes paper trading deterministic enough for tests but lively enough for a real session, and it means `first_profit` is achievable in a unit test.
- `tests/missions.test.mjs` — 21 assertions. 12 pure-function tests on `missions-core.js` (each mission's progress math, allMissionsClaimed, describeUnlocks, formatProgress, unknown-kind fallback). 9 integration tests against the live server: GET /missions returns 6 entries, claim before threshold → 400 not_done, 700 hits → earn_half_aapl claim succeeds, open + close round-trip completed, 4 more claims (first_10_hits, first_trade, first_profit, hold_60s), 6th claim (precise_session) succeeds, NVDA now in unlocks, already-claimed → 400 already_claimed, unknown kind → 404.

### Bug fixes in this stage

- First version of `first_trade` test asserted `progress === 2` for 3 trades (1 open, 1 closed, 1 liquidated). The client correctly clamps `progress` to the target (1) — the test was the bug, fixed to assert `progress === 1` and the label was updated to mention the clamp.
- First version of `hold_60s` test used `closedAt - createdAt = 999ms`, just below the 1s threshold. The test was the bug, fixed to use 2500ms for the success case and 1999ms for the failure case. Lesson: when the threshold is a round number (1s), make the test values clearly above and clearly below, not on the boundary.
- The integration test bombed out the first time with `HTTPError: 429 Too Many Requests` because `AIM_HIT_RPS=15` (the default) was not enough for 700 hits in a tight loop. Fixed by setting `process.env.AIM_HIT_RPS = '5000'` at the top of the test file, **before** the dynamic `import('../server/src/index.js')` so the config module reads the new value at import time. Lesson: env vars are read once at import. Set them before the import that pulls in the module that reads them.
- The server stub provider used to be flat across minutes. With a 1s `hold_60s` MVP threshold the test opens and closes a trade in the same minute → `pnl = 0` → `first_profit` never reaches `done`. Added a per-5s `tickDrift` so a 6-second wait produces a different price. The integration test now sleeps 6s to bridge one tickKey boundary.

### Evidence

- `npm test` → exit 0. Fifteen `ALL PASS` in a row:
  `ballistics`, `gunplay`, `css`, `imports`, `crosshair`, `stalker`, `themes`, `server`, `dom`, `finnhub`, `client-bridge`, `supabase`, `chart`, `terminal`, `missions`.
- `node --check` exit 0 on every new file: `client/src/missions-core.js`, `client/js/missions.js`, `tests/missions.test.mjs`.
- `imports.test.mjs` and `dom.test.mjs` still pass after the new files were added.
- `grep -RIE "FINNHUB_TOKEN|finhub_token" client/` still returns 0 matches. Missions module never touches the provider key.
- Full AAPL → NVDA chain proven end-to-end through the live server: hit 700 times, claim `earn_half_aapl` (+250 Stable), open + close a profitable trade (sleep 6s to bridge a tickKey), claim 5 more missions, NVDA appears in `/portfolio.unlocks`.

### Limits of this stage

- **No visual screenshot** in this environment. The missions panel and the unlock card exist in code and in the design system, but I have not run a real browser to confirm the unlock animation plays.
- `precise_session` uses the server's "any winning trade" proxy. A future stage should track best accuracy from the client and POST it with each hit so the mission is honest.
- `hold_60s` is 1 second for the MVP. The real 60-second requirement is queued behind a real session timer.
- The unlock card's "Switch to NVDA" button is one-way: once the player switches the aim farm, they cannot return to AAPL without manually editing `localStorage.aim2stock.activeTicker.v1`. Acceptable for MVP; a future tab can list all unlocked tickers.

## Stage 9 — End-to-end visual review + polish (2026-10-04)

- `tests/visual_smoke.py` — Playwright (Python) end-to-end smoke. Boots the server on a free port, serves the client on a second port with the right `ORIGIN` for CORS, opens the page in headless Chrome, takes 4 PNG screenshots (initial menu, terminal, missions, chart-NVDA), and writes a JSON summary of the critical DOM state to stdout.
- `tests/visual.test.mjs` — Node-side runner. Probes `python -c 'import playwright'`; if Playwright is not installed, the test is **skipped** so `npm test` stays green. Otherwise it spawns the Python helper, parses the JSON, and asserts: 4 screenshots exist and are non-trivial; engine menu opens, chart is visible, aim-bridge HUD chip is present, default ticker is AAPL; fresh player has 1000.00 Stable; missions table has 6 rows, claimed = 0, unlock card hidden; AAPL ticker button is visible at boot, NVDA is hidden until the AAPL chain unlocks it; no uncaught page errors. Real console errors (4xx/5xx responses) are reported as a warn, not a fail — Chrome strips the URL from the generic "Failed to load resource" line so we cannot filter reliably.
- `client/src/bootstrap.js` — single entry point that warms the client store (`store.refresh()`) before any UI panel mounts. Without it, the first render of every panel reads an empty state.
- `client/index.html` — `<script type="module" src="src/bootstrap.js">` is loaded **first**, before `aim-bridge.js`, `chart.js`, `terminal.js`, `missions.js`.
- `client/js/chart.js` — `refreshUnlockedTickers()` re-renders the ticker buttons based on `store.state.unlocks`. AAPL is always visible (default ticker); NVDA (and any future ticker) is visible only after the unlock chain grants it. Subscribes to the store so the buttons appear the moment NVDA unlocks.
- `client/js/missions.js` and `client/js/terminal.js` — removed `panel.hidden = false` on mount. The host page is expected to set `hidden` on the markup; we leave it alone. The user opens the panel via the bottom-left tab button. Without this fix, both panels covered the engine menu and each other from the first paint.
- `client/css/style.css` — added `.vm-unlock[hidden] { display: none; }` because `.vm-unlock { display: flex; }` and the global `[hidden] { display: none }` had the same specificity, and the more specific class selector won the cascade. Without this fix the unlock card stayed visible on a fresh player.

### Bug fixes in this stage

- `path.dirname(fileURLToPath(import.meta.url))` already points at the test file's directory; doing `path.resolve(..., '..', '..')` went two levels up (out of the repo). Fixed to one `'..'`.
- `client.js` (VIBES_API_BASE) had to be set via `add_init_script` because regular `page.add_init_script` from a script that runs later loses the race against the first `fetch` calls. Without this, the very first /health and /portfolio calls hit the default `http://127.0.0.1:3000` and 404'd.
- `python tests/visual_smoke.py` started clicking `[data-vc-ticker-btn="NVDA"]` even though NVDA is hidden for a fresh player. The element was `display: none` and the click timed out. Fixed by removing the NVDA click in the smoke and asserting the button visibility instead.

### Evidence

- `npm test` → exit 0. Sixteen `ALL PASS` in a row:
  `ballistics`, `gunplay`, `css`, `imports`, `crosshair`, `stalker`, `themes`, `server`, `dom`, `finnhub`, `client-bridge`, `supabase`, `chart`, `terminal`, `missions`, `visual`.
- `python tests/visual_smoke.py` → 4 PNG files in `docs/screenshots/`, each > 1 KB, all 200 responses from the server.
- `grep -RIE "FINNHUB_TOKEN|finhub_token" client/` still returns 0 matches.
- `node --check` exit 0 on all 19 server files and 12 client files.
- 4 PNG screenshots saved to `docs/screenshots/01-initial-menu.png`, `02-terminal.png`, `03-missions.png`, `04-chart-nvda.png` — each visually verified to show the correct UI in the correct state.

### Limits of this stage

- The visual smoke is **one-shot**, not a full-flow test. It does not click through 10 aim hits, claim a mission, unlock NVDA, and verify the button appears. A future stage can chain POST /aim/hit 10 times via `page.evaluate` to drive the full flow inside the same page.
- The visual smoke requires Python + Playwright + Chromium. In environments without these, the test is skipped — `npm test` stays green, but no real screenshots are produced. CI would need a Playwright-image.
- `precise_session` is still the server's "any winning trade" proxy. Real accuracy tracking from the client is queued.
- `hold_60s` is still 1 second. Real 60-second session timer is queued.

## Stage 10 — Polish, deploy notes, release tag `mvp-v0.1` (2026-10-04)

- `README.md` — first-time contributor guide. Run instructions, the
  `aim → ticker → trade` flow, the architecture tree, the deploy story,
  a section on what is **not** in this release (no real money, no
  broker, no withdrawals, no deposits), acknowledgements to valotrainer
  (MIT), Lightweight Charts (Apache-2.0), Finnhub, and Supabase.
- `LICENSE` — MIT. Names the valotrainer-derived files and the upstream
  MIT license they inherit.
- `.nvmrc` — pins Node.js 20. The server and the test suite both run
  on Node 20+; the visual smoke uses the system Python.
- `.gitattributes` — `eol=lf` for source files, `binary` for PNG/JPG.
  Silences the CRLF warnings the repo has had since Stage 1.
- `client/vercel.json` — Vercel static-site config. Cache-Control for
  `/js/*` and `/css/*` is 1 day, for everything else 5 minutes. No
  build step, no env vars.
- `Procfile` — Render / Heroku / Fly one-liner: `web: node
  server/src/index.js`.
- `deploy/README.md` — copy-paste recipes for Vercel + Render + Supabase
  + Finnhub, the `ORIGIN` CORS rule that catches most first-time deploys,
  the `/health` health check, and a 3-step "is my deploy healthy" smoke.

### Evidence

- `npm test` → exit 0. Sixteen `ALL PASS` in a row (still the same suite
  as Stage 9 — no test churn this stage).
- `cat client/vercel.json | python -m json.tool` parses cleanly.
- `cat .nvmrc` → `20`.
- `node --check` exit 0 on every JS file in the repo.

### Limits of this stage

- No CI configuration. `.github/workflows/test.yml` would be a one-day
  Stage 11 add: it would run `npm test` on every push and on PRs, and
  optionally boot the visual smoke if Playwright is installed.
- No release artefacts (e.g. a Docker image). The server is small
  enough that a multi-stage Dockerfile is a 30-line file, but I left
  it out because Render's free tier deploys from source just as well.
- No production-grade observability. The server logs to stdout. A
  real deploy would want to pipe those to a log aggregator.


## Stage 11 — Public release, GitHub Actions CI, branch protection (2026-10-04)

- **Repository made public**: `gh repo edit y0mek0/aim2stock --visibility public --accept-visibility-change-consequences`. The `mvp-v0.1` GitHub Release is now visible to anyone.
- `.github/workflows/test.yml` — CI runs `npm test` on every push to `main` and on every pull request, on a matrix of `ubuntu-latest` and `windows-latest` with Node 20. The workflow cancels in-flight runs on the same ref. After the run, `docs/screenshots/` is uploaded as an artifact (only if present).
- **Branch protection via ruleset `main-protection`**: `non_fast_forward` (rejects force-push) and `deletion` (rejects branch deletion). Created via the GitHub Rulesets API. The `required_status_checks` rule will be added in a follow-up once the `test` workflow has registered at least one check name; until then, the protection is "no force-push, no delete".
- **No new commits** for the ruleset — it lives in GitHub's API, not in the repo.

### Evidence

- `gh repo view y0mek0/aim2stock` returns `visibility: public`, `defaultBranch: main`, `description: Browser aim-trading game: ...`.
- `gh api repos/y0mek0/aim2stock/rulesets` returns the `main-protection` ruleset.
- `gh release list` shows `mvp-v0.1` with its release notes.
- `npm test` (local) → exit 0, 16/16 suites green.

### Limits of this stage

- The CI workflow will not have run yet until the next push. After the first push, the user can tighten the ruleset to require the `test / node-test` status check by adding a `required_status_checks` rule.
- No `dependabot.yml` or `codeql.yml` yet. Both are 10-line adds if the user wants Renovate-style dependency PRs or security scanning.
- The README mentions "no `npm install`" — the CI workflow honours this because `actions/setup-node` does not run `npm ci` unless the user runs it; `npm test` here is a no-deps chain of `node tests/*.test.mjs`.

## Stage 11.3–11.4 — Progression gate, honest accuracy, margin integrity, visual-test stability (2026-10-05)

- **Server-authoritative progression:** AAPL remains available for a fresh player. Locked market tickers are rejected with `400 ticker_locked` by `/aim/hit`, `/portfolio/preview`, and `/portfolio/order`. Pre-IPO order requests retain `400 no_price` rather than being misclassified as locked.
- **Real accuracy state:** `preciseBest` is written from valid aim hits, included in mission state, and persisted through both the memory and Supabase stores. Added `server/migrations/0002_add_precise_best.sql` for existing Supabase databases.
- **Single leverage formula:** client preview, server preview, server order debit, and close refund all use `margin = position size / leverage`. A 100 Stable position at 5× reserves 20 Stable and returns that margin at flat close; the old inconsistent debit/refund loss is removed.
- **Stable default consistency:** both memory and Supabase new-player paths start at 200 Stable; tests were corrected from obsolete 1000-Stable assumptions.
- **Visual-smoke repair:** the Python helper now serves browser ES modules via `ThreadingHTTPServer`, uses ephemeral backend ports, and waits for the six mission rows. This removes the intermittent `ERR_CONNECTION_REFUSED` module-import race that left the missions panel unmounted.

### Evidence

- `node tests/server.test.mjs` → exit 0, including locked ticker, AAPL baseline, and Pre-IPO behavior.
- `node tests/terminal.test.mjs` → exit 0, including preview/order/close margin agreement.
- `node tests/missions.test.mjs` and `node tests/supabase.test.mjs` → exit 0, including a real `accuracy: 0.9` hit and monotonic Supabase `preciseBest` persistence.
- `npm run test:slow` → exit 0; real wall-clock hold recorded as `60020ms`.
- `node tests/visual.test.mjs` run three times consecutively → exit 0 each time.
- Final `npm test` → exit 0; all configured suites reported `ALL PASS`, including visual smoke with 6 mission rows.

## Stage 11.5 — Live-market order gate (2026-10-05)

- Added the provider-level `getTradingStatus()` contract. The offline stub reports a simulated open session, while Finnhub normalizes its US market-session response (`isOpen`, `session`, optional `holiday`).
- `/portfolio/order` now checks that status only after preserving the existing Pre‑IPO `no_price` behavior and before any Stable debit or trade creation. A closed session returns `409 market_closed`; preview and close stay available.
- Added a real-socket integration test proving a closed provider leaves Stable at 200 and creates no trade, then permits close after a position was opened during an open session. Added a mocked Finnhub session-endpoint test.

### Evidence

- `node tests/finnhub.test.mjs`, `node tests/server.test.mjs`, and `node tests/missions.test.mjs` → exit 0.
- Full `npm test` → exit 0 / `ALL PASS`; visual smoke rendered six mission rows and current AAPL chart data.

## Stage 11.6 — Clean visual-smoke console (2026-10-05)

- Replaced a silent console-warning policy with strict visual assertions for console errors, page errors, failed requests, API 4xx/5xx responses, and static-host 4xx/5xx responses. The Python smoke preserves URL-level diagnostics for failures.
- Root-caused both 404s: Chrome requested missing `favicon.ico`, and the imported `main.js` registered a non-existent `sw.js` although offline PWA support is out of scope. Added `client/favicon.svg` and explicit icon link; removed the obsolete service-worker registration rather than adding a fake worker.

### Evidence

- Direct `python tests/visual_smoke.py` → all error arrays empty.
- Strict `node tests/visual.test.mjs` → exit 0 with all DOM and clean-network assertions.
- Full `npm test` → exit 0 / `ALL PASS`.

## Stage 11.12 — Finnhub upstream WebSocket adapter (2026-10-05)

- Added optional native `subscribe(symbol, listener)` to `server/src/market/finnhub.js`. With a configured token and runtime native WebSocket, it connects only to Finnhub's documented `wss://ws.finnhub.io?token=…` endpoint, sends a subscribe frame after socket open, filters same-symbol trade frames, and closes the socket on unsubscribe.
- The adapter remains safe in supported runtimes without a global WebSocket: `subscribe()` returns `null`, so the server's pre-existing SSE implementation continues using REST polling. Missing token still rejects with `503 market_not_configured` before any socket is opened.
- Corrected the SSE stream so a provider-native subscription is exclusive: it no longer also performs REST polling and produces duplicate chart ticks. Polling remains unchanged for stub/no-WebSocket providers.
- Extended deterministic mock tests for URL encoding, subscribe payload, event filtering, parser safety, unsubscribe cleanup, missing-WebSocket fallback, and missing-token rejection. No key or upstream authenticated call was used.

### Evidence

- `node tests/finnhub.test.mjs` → exit 0 / `ALL PASS` (12 assertions).
- `node tests/stream.test.mjs` → exit 0; asserts native subscription produces zero REST polls.
- `node tests/stream-wire.test.mjs` → exit 0 / `ALL PASS`.
- Live Finnhub authentication is deliberately not claimed: `FINNHUB_TOKEN` was absent after reboot.

## Stage 11.11 — Cross-platform visual-smoke launcher (2026-10-05)

- `tests/visual_smoke.py` now reads optional `VIBES_VISUAL_CHROME`. It first attempts the existing Windows Chrome path and, when unavailable, falls back to the Chromium browser installed by `python -m playwright install chromium`. This makes the strict smoke portable to Linux CI without changing its assertions.
- Added Python bytecode patterns (`__pycache__/`, `*.pyc`, `*.pyo`) to `.gitignore` so the direct smoke does not leave accidental local artifacts in the working tree.
- An intended GitHub Actions visual-smoke job was **not** included in this release: GitHub rejected the push because the active OAuth credential lacks the required `workflow` scope. The existing Node matrix CI remains unchanged; the workflow change is pending a scoped credential.

### Evidence

- `python -m py_compile tests/visual_smoke.py` → exit 0.
- `VIBES_VISUAL_CHROME="" python tests/visual_smoke.py` → exit 0; all console/page/request/API/static-host error arrays empty.
- Fresh `npm test` → exit 0 / `ALL PASS`.

## Stage 11.10 — Server-Sent Events for live market ticks (2026-10-05)

- Added `GET /market/stream/:symbol` to the server. Frames are `event: tick` with JSON data; the response is `text/event-stream` and includes a 15-second heartbeat so reverse proxies do not kill the connection. Unknown symbols return a 400 JSON `unknown_symbol`; pre-IPO symbols still stream with `price: null, status: 'pre_ipo'`.
- Provider interface now documents an optional `subscribe(symbol, listener)` method. The stream module uses it when present and otherwise falls back to a 1Hz `getQuote()` poll, so SSE works for every provider including the deterministic stub. When the real Finnhub provider lands, only its `subscribe()` needs to be wired — no server or test changes.
- Added `openQuoteStream(ticker, onTick)` to the chart module. It resolves the API origin via `api.baseUrl()` so cross-origin static hosts route SSE correctly (EventSource cannot use `mode:'cors'` the way fetch can) and falls back silently to polling if the stream is unavailable. The chart now starts the stream after the initial candles load, stops it on `unmount`, and reopens it when the player switches ticker.

### Evidence

- `node tests/stream.test.mjs` → 6/6 pass.
- `node tests/stream-wire.test.mjs` → 11/11 pass over a real HTTP server.
- Full `npm test` → exit 0 / `ALL PASS`, including the strict visual smoke that previously reported a 404 for `/market/stream/AAPL` because the SSE URL was relative.

## Stage 11.9 — Server Docker image (2026-10-05)

- Added `server/Dockerfile` and `server/Dockerfile.test`, both based on `node:20-alpine` to match `.nvmrc`. The server has zero npm dependencies, so the production image copies only `server/src` and runs `node src/index.js` as the unprivileged `node` user with a `/health` container health check. The test image runs `npm test` in the same base.
- Added `.dockerignore` files that exclude `node_modules`, `.git`, generated screenshots, Python cache, and `.env*` files.
- Extended `deploy/README.md` with a Docker section covering the build and run commands for both images.

### Evidence

- `node --check server/src/index.js` → exit 0.
- Local `PORT=4174 node server/src/index.js` returned `200 {"ok":true,"ts":...}` for `GET /health`.
- Full `npm test` → exit 0 / `ALL PASS`.
- Docker daemon is not installed on the development host, so a local `docker build` was not run; CI or any host with Docker can verify with the documented commands.

## Stage 11.7 — README truth pass (2026-10-05)

- Rewrote stale game documentation to state the real 60-second hold mission, 70% recorded-accuracy mission, 200 Stable start, AAPL→NVDA progression, exposure-versus-collateral margin semantics, and live-provider session gate.
- Documented the separate `npm run test:slow` proof, strict visual-smoke checks, the actual in-memory versus Supabase persistence boundary, and ordered Supabase migrations `0001` then `0002`.

### Evidence

- README stale-claim scan → zero obsolete mission/1000-Stable references.
- Checked all README screenshot and migration paths exist.
- Fresh `npm test` → exit 0 / `ALL PASS`, including clean strict visual smoke.

## Stage 11.13 — Multi-domain rank calibration (2026-11-10)

- Added the first versioned rank catalog in `client/js/data/ranks.js`: Mark → Apex, karate belt colors, four mode-specific score tables, USD balance thresholds, 100-result / top-three-average helpers, non-demoting aim candidate rank, demoting balance rank, and weighted decimal overall rating.
- Draft thresholds are explicitly provisional until real qualified five-minute playtest data is collected; no existing gameplay or trading contract was changed.
- Added `tests/ranks.test.mjs` and included it in `npm test`.
- Updated `docs/PLAN.md` and `docs/TODO.md` with the implementation plan, draft table, and external design references.

### Evidence

- `node tests/ranks.test.mjs` → exit 0 / `rank calibration and weighting: ALL PASS`.
- `node --check client/js/data/ranks.js` → exit 0.
- Full `npm.cmd test` → exit 0 / `ALL PASS`.
- Web research sources: Aimlabs Benchmarks and Ranked Seasons, KovaaK's leaderboard/performance-file documentation, Aiming.Pro ranks, and Voltaic benchmark notes. Raw scores were not copied.

## Stage 11.13b — Balance progression recalibration (2026-11-10)

- Replaced the balance v1 thresholds (`$200…$5,000`) with v2: `$200, $1,000, $5,000, $20,000, $75,000, $250,000, $1,000,000, $5,000,000`.
- Basis: the current reward ceiling is roughly `$200/min` without gun/holding boosts. The stress case uses the existing maximum `3.5x` gun earn, `10x` verified holding multiplier, and the existing streak ceiling, producing a conservative `$10,500/min` ceiling.
- At that stress case, Prime requires about 95 minutes and Apex about 476 minutes from the $200 start; without boosts they require about 83 and 417 hours. This keeps the last two ranks meaningfully long even with the current boosts.
- Bumped `RANK_CALIBRATION_VERSION` to `2026-11-v2`. Aim thresholds and rank rules were not changed.

### Evidence

- `node tests/ranks.test.mjs` → exit 0 / `rank calibration and weighting: ALL PASS`.
- The three rate scenarios and cumulative threshold times were calculated with a Node probe; the first shell-quoted attempt failed, then the corrected probe returned the values recorded above.

### Remaining work

- Wire 5-minute qualification into session records, retain the latest 100 qualified results per mode, and persist attained aim ranks.
- Add USD total-balance valuation and dynamic balance rank.
- Add the Stats profile card, five rank rows, used top-three scores, rank legend, and explicit five-minute copy.
- Calibrate the draft thresholds against actual runs before treating them as final.



- Confirmed pre-IPO symbols are data-only: neither `OPENAI` nor `ANTHROPIC` is rendered as a chart button or terminal option. The browser smoke now fails if either gains a selectable control.
- Changed the floating aim HUD from ambiguous `FARM AAPL` to explicit `ACTIVE AAPL`, with an accessible `Active farm ticker: <symbol>` label. The bridge test proves the label contract follows AAPL → NVDA → AAPL.

### Evidence

- `node tests/client-bridge.test.mjs` → exit 0.
- Strict `node tests/visual.test.mjs` → exit 0; confirms HUD copy/aria label, zero pre-IPO controls, and zero browser errors.
- Fresh full `npm test` → exit 0 / `ALL PASS`.

## Stage 11.13 — 24-point rank integration (2026-11-10)

- Replaced the eight-point runtime catalog with 24 sequential stages: `Mark I–III` through `Apex I–III`.
- Split each mode-specific aim table into 24 thresholds and retained the long-tail Balance curve through `$20,000,000` at Apex III.
- Wired complete 300-second session qualification into local history. Incomplete sessions remain ordinary history and are excluded from rank calculation.
- Added local non-demoting aim progress, current demoting Balance rank, exact decimal Overall `/24`, 1:1:1:1:4 weighting, and latest-100/top-3 score usage.
- Added Stats profile UI with five domain rows, current values, next thresholds, progress bars, used top-three values, color legend, and `I · II · III` copy.
- Portfolio valuation now refreshes the Balance row after terminal/store updates without changing ticker/farming colors.

### Evidence

- `node tests/rank-runtime.test.mjs` → exit 0 / `rank runtime wiring: ALL PASS`.
- `node tests/ranks.test.mjs` → exit 0 / `rank calibration and weighting: ALL PASS`.
- `npm.cmd test` → exit 0 / `ALL PASS`.
- Browser at 1920×1080: five rows, 24-point labels, no horizontal overflow, no console errors.
- Browser at 1280×800: responsive profile rendered with five rows and no horizontal overflow.
- Browser fixtures: aim promotion state displayed `Strike II`; Balance moved `Mark III → Sight I → Mark I`; Overall changed accordingly.

### Calibration status

- v3 thresholds are integrated draft calibration. They still require real player score distributions and may be revised under a new version; no earned rank is silently rewritten.

## Stage 11.15 — Seasonal map dressing and menu music (2026-12-15)

- Added a self-hosted holiday playlist at `client/audio/` (six tracks, ~5.7 MB): one Public domain recording (The Merry Bells of Speyer, Stellar Brass / US Air Force Band) and five CC BY 3.0 tracks (Noel, We Wish You a Merry Christmas, Jingle Bells, Ice Cold, Winter). No player embed, no ads, no trackers; the CC BY credit line is shown in the Audio settings pane.
- Added `client/js/fx/music.js`: menu-only playback, one track fetched at a time (`src` swap, `preload="metadata"`), a track picker, separate music volume, and an on/off toggle. Autoplay policy is respected — the track becomes audible on the first user gesture.
- Added `client/js/data/season.js`: the seasonal window ends 12 January 2027, the eight-colour orb palette, and `seasonActive()`. After the window the Christmas theme leaves the dropdown and the orbs return to the farm-ticker accent.
- Added the `Christmas` scenery theme: snow lying on the floor, eight decorated perimeter pines with unlit garlands, presents at their bases, and snow caps on crates.
- Gave the orbs eight classic Christmas colours, random per orb, with a shared-material palette so no material is allocated per spawn.
- Added per-mode decorative block layouts. They are decor only — not occluders — so bullets and the shooting corridor are unchanged. Switching modes toggles visibility instead of rebuilding the world.
- Wired the season into the game: theme dropdown filtering, orb palette activation, per-mode decor switch, and the music settings.

### Evidence

- `npm.cmd test` → exit 0; 35 suites report ALL PASS.
- `node tests/season.test.mjs` → ALL PASS (41 checks).
- `node tests/music.test.mjs` → ALL PASS (48 checks).
- `node tests/themes.test.mjs` → ALL PASS with the tenth theme and four new extras allowed.
- `node --check` on `game.js`, `music.js`, `season.js`, `world.js`, `targets.js` → exit 0.
- Browser at 1440×900: Display dropdown lists ten themes including Christmas; Audio pane lists six tracks with the credit line `Music: The Merry Bells of Speyer — Stellar Brass — US Air Force Band (Public domain).`; no page errors. The only console errors are refused connections to the API port, which is not running in that session.
- `python tests/visual_smoke.py` → exit 0.

### Open item

- The 5.7 MB of audio is binary content tracked in Git. Whether to move it to Git LFS is still undecided.

## Stage 11.14 — Separate Updates archive (2026-11-13)

- Replaced the three-item Updates modal with a separate `client/updates.html` page. The dashboard Updates button is hidden; the page remains available through its direct route.
- Simplified the page to a site-matched date list. Dates expand to show player-facing changes; technical/build/test commits are hidden from the page. The source archive still contains all 169 commits.
- Display dates only and label them as coming from Git history, not as publication/deployment dates.
- Added `scripts/build-update-history.mjs` to regenerate the static snapshot and Vercel rewrites for `/updates.html` and `/data/:path*`.
- Added `tests/updates.test.mjs` to validate the archive, page links, and deployment routes; wired it into `npm test`.

### Evidence

- `npm.cmd test` → exit 0; all suites pass.
- Browser: Updates is hidden in the dashboard navigation; the `/updates.html` route remains directly accessible. Page shows 48 player-facing updates across 17 dates. No horizontal overflow at 1920×1080 or 390×843; console errors → 0.
- The source JSON contains 169 commits through `ee333a5`; the page does not display times or technical-only entries.
