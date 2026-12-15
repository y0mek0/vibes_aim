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
  { key: 'crimson', color: '#d7263d', glow: '#f6d447' },
  { key: 'holly',   color: '#1f9d55', glow: '#f6d447' },
  { key: 'gold',    color: '#f6d447', glow: '#f6d447' },
  { key: 'silver',  color: '#c9d4dd', glow: '#f6d447' },
  { key: 'snow',    color: '#f4f1ea', glow: '#f6d447' },
  { key: 'ice',     color: '#6fc7e8', glow: '#f6d447' },
  { key: 'berry',   color: '#b8395c', glow: '#f6d447' },
  { key: 'pine',    color: '#2f7d5c', glow: '#f6d447' },
]);

// The seasonal window ends at the end of 12 January 2027 (local time).
export function seasonActive(now = Date.now()) {
  return now <= new Date(CHRISTMAS_UNTIL + 'T23:59:59').getTime();
}

// The orb palette only applies while the season is live.
export function seasonOrbPaletteActive(now = Date.now()) {
  return seasonActive(now);
}
