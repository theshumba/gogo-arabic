// The travel schedule is unchanged. Each weather reading uses the existing
// site envelope and a daily seasonal curve, including relative warming in
// polar conditions. Values here are local game readings, not forecasts for
// places on Earth.
const clamp = (n, low, high) => Math.max(low, Math.min(high, n));
const damp = {
  Rain: 24,
  Fog: 29,
  Blizzard: 14,
  'Heat wave': -24,
  'Dust storm': -23,
  'Spore cloud': 18,
  'Ash fall': -9,
  'Electrical storm': 13,
};
const warmth = {
  Rain: -0.08,
  Fog: -0.05,
  'Electrical storm': -0.05,
  'Ash fall': -0.06,
  'Spore cloud': -0.04,
  'Dust storm': 0.05,
};
export function air(site, turn, weather) {
  const day = ((turn % 24) + 24) % 24;
  const drift = Math.sin(((site.seed % 216) + turn) * 2.1);
  const cycle = Math.cos(((day - 8.5) * Math.PI) / 12);
  const typical = 0.5 + 0.385 * cycle + 0.045 * drift;
  const fraction =
    weather === 'Heat wave'
      ? 0.944 + 0.05 * drift
      : weather === 'Blizzard'
        ? 0.057 + 0.05 * drift
        : clamp(typical + (warmth[weather] || 0), 0.02, 0.98);
  const temperature = Math.round(site.low + (site.high - site.low) * fraction);
  const humidity = clamp(
    Math.round(site.humidity + (damp[weather] || 0) - 5 * cycle + 5 * drift),
    2,
    100
  );
  return { temperature, humidity };
}
