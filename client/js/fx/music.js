// Menu music — a self-hosted playlist. No player embed, no ads, no trackers.
//
// Tracks are licensed for reuse in games and are hosted in this repository:
//
//   merry-bells-of-speyer.mp3 — "The Merry Bells of Speyer", Stellar Brass /
//     United States Air Force Band of the Rockies. Composition: Ludwig Senfl.
//     PUBLIC DOMAIN recording.
//   noel.mp3 — "Noel", Audionautix (Jason Shaw). CC BY 3.0.
//   wewish-you-a-merry-christmas.mp3 — "We Wish You a Merry Christmas",
//     Audionautix (Jason Shaw). CC BY 3.0.
//   jingle-bells.mp3 — "Jingle Bells", Kevin MacLeod. CC BY 3.0.
//   ice-cold.mp3 — "Ice Cold", Audionautix (Jason Shaw). CC BY 3.0.
//   winter.mp3 — "Winter", Audionautix (Jason Shaw). CC BY 3.0.
//
// Only ONE track is fetched at a time: the element swaps `src`, so the page
// never pulls the whole playlist up front.
//
// Browsers block autoplay until the user interacts with the page, so the
// element starts silent and the first gesture unmutes it.

export const TRACKS = [
  { id: 'merry', file: 'merry-bells-of-speyer.mp3', title: 'The Merry Bells of Speyer',
    artist: 'Stellar Brass — US Air Force Band', license: 'Public domain' },
  { id: 'noel', file: 'noel.mp3', title: 'Noel',
    artist: 'Audionautix (Jason Shaw)', license: 'CC BY 3.0' },
  { id: 'wewish', file: 'wewish-you-a-merry-christmas.mp3', title: 'We Wish You a Merry Christmas',
    artist: 'Audionautix (Jason Shaw)', license: 'CC BY 3.0' },
  { id: 'jingle', file: 'jingle-bells.mp3', title: 'Jingle Bells',
    artist: 'Kevin MacLeod', license: 'CC BY 3.0' },
  { id: 'icecold', file: 'ice-cold.mp3', title: 'Ice Cold',
    artist: 'Audionautix (Jason Shaw)', license: 'CC BY 3.0' },
  { id: 'winter', file: 'winter.mp3', title: 'Winter',
    artist: 'Audionautix (Jason Shaw)', license: 'CC BY 3.0' },
];

const srcFor = t => `/audio/${t.file}`;

let el = null;
let armed = false;
let wanted = false;
let index = 0;
let currentSrc = '';

function ensure() {
  if (el) return el;
  el = new Audio();
  el.loop = false;
  // 'metadata' fetches only the header, not the whole track: the audio body
  // streams when playback actually starts, so page load stays light.
  el.preload = 'metadata';
  el.volume = 0;
  el.addEventListener('ended', () => { next(); });
  return el;
}

function load(track) {
  const a = ensure();
  const src = srcFor(track);
  if (src !== currentSrc) { a.src = src; currentSrc = src; a.load(); }
  const p = a.play();
  if (p && p.catch) p.catch(() => {});
}

export const music = {
  vol: 0.35,
  muted: false,
  get playing() { return !!el && !el.paused; },
  get trackIndex() { return index; },
  get currentTrack() { return TRACKS[index]; },

  // Called on every user gesture: browsers only allow audible playback after
  // an interaction, so this is where the track actually becomes sound.
  unlock() {
    if (!wanted) return;
    const a = ensure();
    if (a.paused) { const p = a.play(); if (p && p.catch) p.catch(() => {}); }
    this.applyVolume();
  },

  // Start after the page has loaded. Autoplay is usually rejected, so the
  // track is queued and armed for the first gesture instead of failing.
  start(trackIndex) {
    wanted = true;
    if (typeof trackIndex === 'number' && TRACKS[trackIndex]) index = trackIndex;
    if (!armed) {
      armed = true;
      const kick = () => { this.unlock(); };
      addEventListener('pointerdown', kick, { once: true });
      addEventListener('keydown', kick, { once: true });
      addEventListener('touchstart', kick, { once: true });
    }
    load(TRACKS[index]);
    this.applyVolume();
  },

  stop() {
    wanted = false;
    if (!el) return;
    el.pause();
  },

  // Pick a specific track by index.
  select(trackIndex) {
    if (typeof trackIndex !== 'number' || !TRACKS[trackIndex]) return;
    index = trackIndex;
    if (wanted) load(TRACKS[index]);
  },

  next() {
    index = (index + 1) % TRACKS.length;
    if (wanted) load(TRACKS[index]);
  },

  setMuted(m) {
    this.muted = !!m;
    this.applyVolume();
  },

  setVolume(v) {
    this.vol = Math.max(0, Math.min(1, Number(v) || 0));
    this.applyVolume();
  },

  applyVolume() {
    if (!el) return;
    el.volume = this.muted ? 0 : this.vol;
  },
};
