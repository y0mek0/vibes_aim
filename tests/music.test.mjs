// Menu music contract: a self-hosted playlist wired to the Audio settings.
// Run: node tests/music.test.mjs
import fs from 'node:fs';
import { TRACKS } from '../client/js/fx/music.js';

const root = new URL('..', import.meta.url);
const read = f => fs.readFileSync(new URL(f, root), 'utf8');
const exists = f => fs.existsSync(new URL(f, root));

let fails = 0;
const ok = (label, cond, extra = '') => {
  if (!cond) { fails++; console.error(`FAIL ${label} ${extra}`); }
  else console.log(`ok   ${label}`);
};

// 1. exactly four remaining tracks, and every listed file is present and web-sized
ok('four remaining tracks', TRACKS.length === 4, `got ${TRACKS.length}`);
ok('removed holiday tracks are not in the playlist', !TRACKS.some(t => t.id === 'merry' || t.id === 'noel'));
ok('removed holiday audio files are absent',
  !exists('client/audio/merry-bells-of-speyer.mp3') && !exists('client/audio/noel.mp3'));
let total = 0;
for (const t of TRACKS) {
  ok(`track ${t.id} file exists`, exists(`client/audio/${t.file}`));
  const size = exists(`client/audio/${t.file}`)
    ? fs.statSync(new URL(`client/audio/${t.file}`, root)).size : 0;
  total += size;
  ok(`track ${t.id} is web-sized`, size > 0 && size < 2 * 1024 * 1024, `${size} bytes`);
  ok(`track ${t.id} has a title`, !!t.title);
  ok(`track ${t.id} has an artist`, !!t.artist);
  ok(`track ${t.id} has a license`, !!t.license);
}
ok('playlist fits in a sane payload', total > 0 && total < 12 * 1024 * 1024, `${Math.round(total / 1024 / 1024)} MB`);

// 2. no third-party player, no ads, no trackers
const music = read('client/js/fx/music.js');
const hosts = (music.match(/https?:\/\/[^'"\s)]+/g) || []).filter(u => !u.includes('creativecommons.org'));
ok('music module has no third-party host', hosts.length === 0, hosts.join(' '));
ok('music module has no iframe/embed', !/iframe|<embed|spotify|youtube|soundcloud/i.test(music));
ok('music loads local files only', /`\/audio\/\$\{t\.file\}`/.test(music));

// 3. behaviour: playlist advances, volume and stop exist
ok('music advances to the next track', /next\(\)/.test(music));
ok('music advances on ended', /'ended'/.test(music));
ok('music has a volume setter', /setVolume/.test(music));
ok('music has a stop path', /stop\(\)/.test(music));
ok('music selects a track by index', /select\(/.test(music));
ok('music has a random track picker', /randomize\(\)[\s\S]*Math\.floor\(Math\.random\(\) \* TRACKS\.length\)/.test(music));

// 4. the game wires it into the Audio settings pane
const game = read('client/js/game.js');
const html = read('client/index.html');
ok('game imports the music module', /from '\.\/fx\/music\.js/.test(game));
ok('game imports the track list', /TRACKS/.test(game));
ok('game starts music on load', /startMusic\(\)/.test(game));
ok('game randomizes the track on every boot', /settings\.musicTrack = music\.randomize\(\);[\s\S]*saveSettings\(\);/.test(game));
ok('game keeps music running during a session', /Music intentionally continues through the run/.test(game) && !/stopMusic\(\); \/\/ music is a menu track/.test(game));
ok('game restores music in the menu', /startMusic\(\); \/\/ menu music comes back/.test(game));
ok('music toggle exists in the Audio pane', /id="s-music-on"/.test(html));
ok('music volume slider exists in the Audio pane', /id="s-music-vol"/.test(html));
ok('track picker exists in the Audio pane', /id="s-music-track"/.test(html));
ok('track credit line exists', /id="s-music-credit"/.test(html));
ok('music volume is persisted', /musicVol/.test(game) && /musicOn/.test(game) && /musicTrack/.test(game));

// 5. deployment serves the audio folder
const vercel = JSON.parse(read('vercel.json'));
const rewrites = vercel.rewrites || [];
const audioRewrite = rewrites.find(r => r.source === '/audio/:path*');
ok('vercel rewrites /audio/:path*', !!audioRewrite);
ok('audio rewrite targets the client folder', audioRewrite?.destination === '/client/audio/:path*',
  audioRewrite?.destination || 'missing');

if (fails) { console.error(`${fails} FAILURES`); process.exit(1); }
console.log('ALL PASS');
