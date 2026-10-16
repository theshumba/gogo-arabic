// Light through the day, from the player's own clock (as the DS Pokémon games do).
// One light direction is drawn into the art; this only shifts colour and darkness:
// warm at dawn, clear by day, gold in late afternoon, dusky rose at sunset, blue at night.
// Indoors changes far less, as rooms are lamp-lit. Returned colour multiplies the scene.
const KEYS = [
  [0, 0x5a6aa8], [5, 0x5a6aa8], [6, 0xf2c8b8], [7.5, 0xfff0e0], [9, 0xffffff],
  [15.5, 0xffffff], [17, 0xffe2b0], [18.5, 0xe8a898], [19.5, 0x8a7ab0], [20.5, 0x5a6aa8], [24, 0x5a6aa8],
];
const INDOOR_NIGHT = 0xd8c4b0;

const mix = (a, b, t) => {
  const ch = (c, s) => (c >> s) & 255;
  const lerp = (s) => Math.round(ch(a, s) + (ch(b, s) - ch(a, s)) * t);
  return (lerp(16) << 16) | (lerp(8) << 8) | lerp(0);
};

export function skyColour(hour) {
  const h = ((hour % 24) + 24) % 24;
  for (let i = 0; i < KEYS.length - 1; i += 1) {
    const [h0, c0] = KEYS[i], [h1, c1] = KEYS[i + 1];
    if (h >= h0 && h <= h1) return mix(c0, c1, h1 === h0 ? 0 : (h - h0) / (h1 - h0));
  }
  return 0xffffff;
}

// How dark it is, 0 by day to 1 at night: lamps and fires glow by this much.
export function darkness(hour) {
  const c = skyColour(hour);
  const brightness = (((c >> 16) & 255) + ((c >> 8) & 255) + (c & 255)) / (3 * 255);
  return Math.max(0, Math.min(1, (1 - brightness) / 0.45));
}

export function lightFor(hour, outdoor) {
  if (outdoor) return { colour: skyColour(hour), glow: darkness(hour) };
  const d = darkness(hour);
  return { colour: mix(0xffffff, INDOOR_NIGHT, d), glow: 0.35 + 0.65 * d };
}

// The hour to show: the player's clock, or ?hour= for stills and testing.
export function currentHour(now = new Date(), search = typeof location !== 'undefined' ? location.search : '') {
  const forced = Number(new URLSearchParams(search).get('hour'));
  if (search.includes('hour=') && Number.isFinite(forced)) return forced;
  return now.getHours() + now.getMinutes() / 60;
}
