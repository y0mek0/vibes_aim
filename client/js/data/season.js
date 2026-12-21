// Seasonal layer — data only (no three.js), testable in node.
//
// The Christmas dressing is temporary. It is live until 12 January 2027 and
// then the code path switches itself off: the theme disappears from the
// Display dropdown, the orb palette goes back to the farm-ticker accent and
// the festive scenery is never built.

export const CHRISTMAS_THEME_ID = 'christmas';
export const CHRISTMAS_UNTIL = '2027-01-12';

// Eight classic Christmas colours for the orbs. Random per orb, shared
// materials, slight emissive glow.
export const ORB_PALETTE = Object.freeze([
  { key: 'crimson', color: '#ff4961', glow: '#ff8a95' },
  { key: 'holly',   color: '#38d879', glow: '#8affb5' },
  { key: 'gold',    color: '#ffd95a', glow: '#fff0a8' },
  { key: 'silver',  color: '#e8f3fb', glow: '#ffffff' },
  { key: 'snow',    color: '#ffffff', glow: '#ffffff' },
  { key: 'ice',     color: '#8de7ff', glow: '#c8f6ff' },
  { key: 'berry',   color: '#f05d83', glow: '#ffb0c4' },
  { key: 'pine',    color: '#56d99a', glow: '#a6ffd1' },
]);

// The seasonal window ends at the end of 12 January 2027 (local time).
export function seasonActive(now = Date.now()) {
  return now <= new Date(CHRISTMAS_UNTIL + 'T23:59:59').getTime();
}

// The orb palette only applies while the season is live.
export function seasonOrbPaletteActive(now = Date.now()) {
  return seasonActive(now);
}
