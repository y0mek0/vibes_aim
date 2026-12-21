# CLEAR_LIST_DESEMBER

**AIM2STOCK visual-development baseline**  
**Recorded:** 2026-12-21  
**Status:** user-approved starting point for the next graphics iterations

## What this baseline means

This is the visual starting point to continue from: the established map is restored, and the newer Christmas orb palette is kept. From here, do small, reviewable improvements and test each changed slice. Do not silently redesign or replace the map.

### Keep as-is

- The established range/map from the current committed `client/js/three/world.js` baseline: floor and markings, blocks/layout, outdoor sun/sky, perimeter scenery and physical in-world scoreboard.
- The current newer orb palette/material changes in `client/js/data/season.js` and `client/js/three/targets.js`, with seasonal palette wiring in `client/js/game.js`.
- The industrial-punk style: slightly darker and more detailed, not photorealistic.
- Existing gameplay geometry and rules: block positions, collision, raycast, occluders, target spawns, firing lanes, hitboxes, scoring and mode behavior.

### Do not change without explicit approval

- Map layout, room/roof/ceiling, sun/sky, base floor material or markings, gameplay blocks, camera framing, scoreboard.
- Weapons or screen HUD.
- Authentication, trading, economy, API, database, music/audio behavior.
- Production deployment or remote Git state.

### Visual work allowed after this checkpoint

Only restrained additions on top of the preserved map: compatible industrial surface details; layered snow that leaves the underlying floor and markings intact; three camera-visible stylized trees at the edges between blocks; readable seasonal orb colors. Decorative objects must stay outside gameplay raycast/occluder collections. Use verified-licensed assets only; prefer existing/shared or instanced geometry.

## Verified state at this checkpoint

- Repository HEAD observed: `62415a1` (`perf(load): serve libraries and fonts locally, lazy-load the wallet SDK`).
- `client/js/three/world.js` has no content diff from HEAD (`git diff --quiet HEAD -- client/js/three/world.js` returned 0).
- New orb changes are still present in the working tree; they were not reverted.
- Focused checks passed: `node --check client/js/three/world.js`, `node --check client/js/three/targets.js`, `node tests/season.test.mjs`, `node tests/themes.test.mjs`.
- Fresh local gameplay screenshot was captured at `C:\Users\azi\AppData\Local\hermes\cache\scratch\aim2stock-old-map-new-orbs.png`; browser console reported 0 errors. The frame shows the restored outdoor range and one visible orb; it does not prove all palette colors simultaneously.
- Local preview URL: `http://127.0.0.1:4173/`.
- Full `npm.cmd test` has not been rerun after the latest local changes. FPS has not passed a reliable same-harness comparison.
- **Important:** this is a clean visual baseline, not a clean Git working tree. Other code files and five existing screenshot files are modified locally. Preserve them; do not use broad reset/restore/add commands.

## How to continue

Use `docs/GRAPHICS_UPGRADE_PLAN.md` as the detailed phase/checklist and append dated evidence there after each completed slice. Work in this order:

1. Compare proposed edits against this baseline; touch only the requested scene/target files.
2. Implement one visual slice at a time, with no map or gameplay-geometry changes.
3. After each slice, run `node --check` for changed modules, the narrow relevant tests, then a fresh local browser gameplay view and console check. Record exactly what changed and what the screenshot proves.
4. Stop and restore the slice if it changes the established map, blocks, target behavior or visible firing lane.
5. After the last approved slice, run the full `npm.cmd test` once and make one final screenshot. Report local evidence separately from production.

## Resume after model switch

Read this file and `docs/GRAPHICS_UPGRADE_PLAN.md`, then inspect live `git status --short` before editing. The map file must still match its approved baseline unless the user approved a change; retain the orb changes. Continue from the first unchecked plan item and append a short dated log entry after each completed stage. Do not claim a test, commit, push or deployment without fresh output proving it.
