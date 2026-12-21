# AIM2STOCK Graphics Upgrade — Working Plan

Status: **Phase 0 audit in progress**  
Owner: AIM2STOCK project  
Updated: 2026-12-21

## Product direction confirmed by the user

Improve the existing arena's visual quality while preserving its established industrial punk identity. Make the scene somewhat darker and more detailed, not photorealistic. Keep the existing room, roof/ceiling, sun, floor material and markings, map dimensions, block positions, camera, physical in-world scoreboard and its contents. Add winter dressing (snow, small drifts, snow caps and three clearly visible trees at the edges between existing blocks) without changing gameplay. Orb colors may be made clearer/brighter within the existing palette. Use only assets whose licenses are verified. Weapon viewmodels and screen HUD redesign are explicitly out of scope for this pass.

## Hard boundaries

- Do not invent or replace environment elements: no new moon/sun, roof, sky composition, floor, room layout or lighting setup unless the owner explicitly approves it.
- Do not move, resize or replace gameplay obstacles. Preserve collision, raycast, occluder, spawn, hitbox, scoring and mode behavior.
- Keep the physical 3D scoreboard unchanged.
- Keep audio, trading, auth, API and database behavior unchanged.
- Do not add runtime CDN dependencies, heavy post-processing, new game engines or heavy libraries.
- Prefer existing geometry/materials, shared assets and `InstancedMesh`; use lightweight licensed assets only where they fit the existing style and are worth their download/performance cost.
- Never discard unrelated pre-existing working-tree edits or screenshots. No broad `git checkout`, `git reset`, `git clean`, or `git add -A`.
- Work locally. No production deployment or push unless separately requested.

## Execution sequence and acceptance gates

### Phase 0 — establish a safe baseline (current)

1. Read repository instructions and inspect the working tree before editing.
2. Record the current HEAD, every pre-existing modified path and the relevant scene diff. Preserve unrelated changes.
3. Compare `client/js/three/world.js` in the working tree with the current committed version and identify only the edits from the latest graphics iteration.
4. Run the current local app and capture the established scene before restoring anything, when possible. Use a fresh URL/cache-bust and the actual gameplay camera.
5. Restore only the scene/environment changes that diverged from the established committed baseline; do not touch unrelated chart/music/font/auth files or screenshot edits.
6. Verify the restored frame against the committed baseline. Do not proceed with new scene styling until room, roof, sun, floor and scoreboard are confirmed unchanged.

**Gate:** exact scene baseline is identified; restored scene has no accidental layout/material substitutions; unrelated dirty files are preserved.

### Phase 1 — visual audit and small asset shortlist

1. Map scene construction, theme application, decorations, material ownership/disposal, renderer configuration, raycast and occluder paths.
2. Capture the same gameplay view at the normal desktop viewport and note active browser, viewport, DPR, renderer counters and FPS context. Treat headless FPS as diagnostic only, not proof of the owner's GPU performance.
3. Inspect available local asset tools without installing anything. If useful, shortlist a very small number of compatible industrial materials/props from sources with explicit licenses; record source, license, resolution and file size before downloading.
4. Keep the existing composition as the reference. No speculative redesign or asset import yet.

**Gate:** file map and asset shortlist are documented; no new dependencies or unlicensed assets.

### Phase 2 — first constrained visual pass

Change one visual category at a time, in this order:

1. **Existing industrial props/materials:** add restrained wear, panel seams, bolts or metal inserts using shared materials or small details. Keep all silhouettes, positions, dimensions and gameplay geometry intact.
2. **Winter overlay:** add modest, uneven snow accumulation on the existing floor and block tops, plus a small number of low-relief drifts. Do not paint over or replace the underlying floor texture/markings.
3. **Three edge trees:** place three camera-visible, stylized pines between existing edge blocks. Check the actual gameplay view, not only object counts. Keep them outside the firing lane and out of collision/raycast/occluder collections.
4. **Targets:** improve contrast/readability using the existing palette and shared materials; bots remain unchanged unless explicitly requested.

Each category gets its own small diff and focused check before starting the next. If a visual change requires moving blocks, changing the environment composition, adding heavy lighting/post-processing or altering gameplay geometry, stop and ask first.

**Gate:** fresh gameplay screenshot matches the existing composition; requested additions are visible; no new gameplay blockers or console/request errors.

### Phase 3 — focused QA after each visual slice

For each changed slice:

- Run `node --check` on changed JavaScript modules.
- Run only the directly affected tests (theme/season, imports, visual contract, or asset routing as applicable).
- Open a fresh cache-busted local browser page; exercise menu → Play → active gameplay.
- Capture and inspect the real camera screenshot. Count all three trees, inspect snow coverage and orb color variety.
- Check that the in-world scoreboard and environment match the baseline; verify no horizontal overflow, page errors, unexpected 4xx/5xx, missing local assets or external CDN requests.
- Check all four modes for any changed scenery/layout behavior. Explicitly verify decorative objects are not added to gameplay raycast/occluder collections.
- Sample FPS and renderer counters over several frames. Compare only with a baseline captured in the same harness; label headless/GPU throttling honestly.

Do not rerun the entire suite after each tiny visual patch. Run the full `npm.cmd test` once after the final local visual pass.

### Phase 4 — final local acceptance

- Run the compact focused checks for all changed contracts, then one final `npm.cmd test`.
- Re-open the local app at the target desktop viewport and capture final evidence.
- Record actual test output, console/network result, visible scene findings, FPS context, touched files and unresolved risks below.
- Do not call this production-verified. Do not push/deploy without a separate request.

## Progress log

### 2026-12-21 — plan created; baseline audit started

- Confirmed scope: preserve the established room/environment; add detail and winter dressing only; weapons and screen HUD excluded; licensed assets only.
- Repository HEAD observed: `62415a1` (`perf(load): serve libraries and fonts locally, lazy-load the wallet SDK`).
- Working tree is already dirty in multiple code files and five screenshots. These changes are not all graphics work; preserve them and do not use broad revert/stage commands.
- `client/js/three/world.js` contains uncommitted changes from the previous graphics attempt (snow overlay tuning, tree placement/count, gifts, caps/drifts). It must be compared with HEAD and restored selectively before new graphics work.
- `docs/PLAN.md` is the general project plan; this file is the graphics-specific execution record so a model switch can resume from a precise checkpoint.
- Restored `client/js/three/world.js` to the exact `HEAD` blob (`git diff --quiet HEAD -- client/js/three/world.js` exit 0; working file blob hash equals the `HEAD` path hash). This removes only the previous uncommitted graphics experiment from that file; unrelated dirty code and five screenshot changes remain untouched.
- Fresh local browser flow reached gameplay at 1924×1076; fresh scene screenshot captured as `graphics-baseline-restored.png` in the Playwright workspace. The shot shows the familiar paved floor/markings, center lane, existing blocks and physical scoreboard; the existing scene sun remains visible. It shows the original small perimeter tree arrangement, with some trees clipped by the camera edges. The camera angle does not show a roof/ceiling, so roof preservation is verified by source restoration, not by this screenshot.
- Browser console errors: 0. Changed local fonts and the self-hosted chart script returned 200; local audio returned 206 Partial Content (expected range response).
- Focused checks passed: `node --check client/js/three/world.js`, `node tests/themes.test.mjs`, `node tests/season.test.mjs`; `git diff --check` passed (only line-ending warnings for other dirty files).
- Phase 0 restoration gate: **passed for the world source and local gameplay smoke**. Remaining baseline limitation: no original roof-visible screenshot was captured, and current FPS/browser harness is not a reliable owner-GPU baseline.
- User has accepted this as the working visual baseline and named it **CLEAR_LIST_DESEMBER**. The canonical starting note is `docs/CLEAR_LIST_DESEMBER.md`; detailed stage gates remain in this file.
- Kept the existing uncommitted orb updates in `client/js/data/season.js` and `client/js/three/targets.js`; did not revert them. `world.js` still matches the committed map baseline.
- Fresh browser gameplay frame captured at `C:\\Users\\azi\\AppData\\Local\\hermes\\cache\\scratch\\aim2stock-old-map-new-orbs.png`. It shows the restored outdoor range, familiar floor markings and blocks, existing sun, physical scoreboard, perimeter trees and one orb. Console errors: 0.
- Focused checks passed: syntax checks for `world.js` and `targets.js`; `tests/season.test.mjs`; `tests/themes.test.mjs`.
- This particular frame shows one visible orb, so it does not prove every palette color is on-screen at once. Roof/ceiling is source-checked against the committed baseline, not visible in this outdoor camera. FPS remains unverified against a reliable same-harness baseline.
- **Next:** Phase 1 audit, then one small, isolated graphics slice at a time. Do not change the established map, base floor, sun/sky, blocks or gameplay geometry. Run focused checks and show a fresh gameplay frame after each slice; wait for the user's review before progressing beyond a shown checkpoint.

### 2026-12-21 — first separate asset study

- Created `docs/previews/001-snow-cap-study.html`: three selectable visual concepts for snow on the same existing industrial block.
- Updated it after user feedback so the snow reads as large piles from the gameplay distance: wide low mound, group of large mounds, and a larger edge pile. Reopened it in desktop preview and confirmed the updated heading and labels.
- It is a concept sheet only: no game/map/target source files were changed and no external assets or dependencies were used.
- A temporary HTTP verification attempt on port 4174 was denied by Windows (`WinError 10013`); the desktop file preview itself opened successfully. This preview has not been integrated into gameplay.
- User choice pending: pick one larger-pile profile, request another revision, or discard the study. Do not integrate any snow geometry until the user chooses.
- Reference research after user feedback: the prior cap-only sketch is the wrong treatment. The useful pipeline items are Blender for shaping/inspection and the existing Three.js renderer for a later in-game test. A [3DAssets.dev snowbank candidate](https://3dassets.dev/assets/alpine-and-arctic-biomes-snowbank-drift-89ea903b) is listed as CC0 1.0, grounded, 896 triangles, about 4.2 × 1.17 × 2.9 m; it is a reference/candidate only and has not been downloaded or integrated.
- Better visual direction for the next concept: broad, asymmetric ground-level drifts that bank against obstacles, with a wind-shaped crest, rounded sloping face and tapered ground contact; review at gameplay distance. Preserve the floor and shooting lanes. A [wind-driven snow deposition paper](https://graphics.berkeley.edu/papers/Feldman-MAW-2002-07/Feldman-MAW-2002-07.pdf) supports shaping deposits around obstacles rather than scattering identical round lumps.
- Built `docs/previews/002-ground-snowdrifts.html` as a separate Three.js study with a ground-level drift bank against the block. It loads the 43 KB GLB in `docs/previews/assets/cc0-snowbank-drift.glb`; the source page lists CC0 1.0. Verified in a local browser: model loaded, 1,858 rendered triangles, zero console errors. Main game files remain untouched.

### 2026-12-21 — classic-map pine attempt removed

- User requested that the stage-1 classic-map preview and its added pines be removed.
- Removed the `base.id === 'desert'` pine block from `client/js/three/world.js` and deleted `docs/previews/003-classic-map-bare-pines.html`.
- The pre-existing seasonal theme branch and unrelated working-tree changes remain untouched. Do not add replacement trees or ornaments unless the user asks.

## Resumption notes for another model/agent

1. Read this file first, then inspect `git status --short` and the exact current diff. Never assume the progress log supersedes live repository state.
2. Preserve all unrelated dirty paths. Work only on the graphics scope described above.
3. Continue from the first unchecked phase/gate and append a concise progress entry immediately after each completed phase or verified fix.
4. Distinguish code edits, committed state, pushed state and production verification. Do not claim a later state without fresh evidence.
