// Seasonal layer contract: the Christmas dressing is temporary and the orb
// palette is data-driven.
// Run: node tests/season.test.mjs
import fs from 'node:fs';
import { ORB_PALETTE, seasonActive, CHRISTMAS_THEME_ID, CHRISTMAS_UNTIL } from '../client/js/data/season.js';

const root = new URL('..', import.meta.url);
const read = f => fs.readFileSync(new URL(f, root), 'utf8');

let fails = 0;
const ok = (label, cond, extra = '') => {
  if (!cond) { fails++; console.error(`FAIL ${label} ${extra}`); }
  else console.log(`ok   ${label}`);
};

// 1. the palette: eight classic Christmas colours, all valid hex
ok('eight orb colours', ORB_PALETTE.length === 8, `got ${ORB_PALETTE.length}`);
const HEX = /^#[0-9a-fA-F]{6}$/;
for (const p of ORB_PALETTE) {
  ok(`palette ${p.key} colour`, HEX.test(p.color), p.color);
  ok(`palette ${p.key} glow`, HEX.test(p.glow), p.glow);
}
ok('palette keys are unique', new Set(ORB_PALETTE.map(p => p.key)).size === ORB_PALETTE.length);
ok('palette has a red', ORB_PALETTE.some(p => p.color.toLowerCase() === '#ff4961'));
ok('palette has a green', ORB_PALETTE.some(p => p.color.toLowerCase() === '#38d879'));
ok('palette has a gold', ORB_PALETTE.some(p => p.color.toLowerCase() === '#ffd95a'));

// 2. the window: open now, closed after 12 January 2027
ok('season is open today', seasonActive());
ok('season closes on 13 January 2027',
  !seasonActive(new Date('2027-01-13T00:00:00').getTime()));
ok('season still open on 12 January 2027',
  seasonActive(new Date('2027-01-12T12:00:00').getTime()));
ok('season window ends on 12 January', CHRISTMAS_UNTIL === '2027-01-12', CHRISTMAS_UNTIL);
ok('christmas theme id', CHRISTMAS_THEME_ID === 'christmas');

// 3. wiring: the game reads the season, the theme ships the extras, the
//    orbs use the shared palette
const game = read('client/js/game.js');
ok('game imports the season module', /from '\.\/data\/season\.js/.test(game));
ok('game gates the theme on the season', /SEASON \|\| t\.id !== CHRISTMAS_THEME_ID/.test(game));
ok('game falls back off the christmas theme', /settings\.theme === CHRISTMAS_THEME_ID\) settings\.theme = 'protocol'/.test(game));
ok('game turns the orb palette on', /T\.setOrbPalette\(true\)/.test(game));
ok('game switches the per-mode decor', /W\.setMode\?\.\(m\)/.test(game));

const targets = read('client/js/three/targets.js');
ok('targets import the shared palette', /import \{ ORB_PALETTE \} from '\.\.\/data\/season\.js(?:\?[^']+)?'/.test(targets));
ok('targets build shared palette materials', /paletteMats = ORB_PALETTE_LOCAL\.map/.test(targets));
ok('targets expose the palette switch', /setOrbPalette/.test(targets));

const world = read('client/js/three/world.js');
ok('world builds decorated pines', /has\('christmastrees'\)/.test(world));
ok('world builds garlands', /has\('garlands'\)/.test(world));
ok('world builds gifts', /has\('gifts'\)/.test(world));
ok('world lays snow on the floor', /TH\.id === 'christmas'/.test(world));
ok('world has per-mode decor layouts', /MODE_DECOR/.test(world));
ok('per-mode decor is not an occluder',
  !/modeGroups\[mode\] = g;[\s\S]{0,400}occluders\.push/.test(world));
ok('world exposes the mode switch', /setMode,/.test(world));

if (fails) { console.error(`${fails} FAILURES`); process.exit(1); }
console.log('ALL PASS');
