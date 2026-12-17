// Stable references to the six seasonal stops in Homestead. Keep them in
// museum order, so a change to the path never changes a saved picture.
export const pressStops = [
  'Hedgerow',
  'Fruit thicket',
  'Herb patch',
  'Nut tree',
  'Cress stream',
  'Hill orchard',
];
export function pressPlot(farm, site) {
  const key = Object.keys(farm?.Wilds || {}).find((i) => farm.Wilds[i]?.item === pressStops[site]);
  return key == null ? null : Number(key);
}
export function beforeGate(entry) {
  const match = typeof entry === 'string' && /^press-([0-5])$/.exec(entry);
  return match ? Number(match[1]) : null;
}
export function saveLeaf(farm, place, kind) {
  const id = pressStops.indexOf(kind);
  if (place !== 'Wilds' || id < 0) return;
  // Earliest visit in each season is enough. Repeated visits do not create
  // a second print. The plant stays in the cupboard for the cook.
  const key = id * 4 + (Math.floor((farm.day - 1) / 7) % 4);
  farm.pressed ||= {};
  if (!Object.hasOwn(farm.pressed, key)) farm.pressed[key] = farm.day;
}
export function validLeaves(farm) {
  if (farm.pressed === undefined) return;
  const good = {};
  for (const [key, day] of Object.entries(farm.pressed || {})) {
    const id = Number(key);
    if (
      String(id) !== key ||
      !Number.isInteger(id) ||
      id < 0 ||
      id >= 24 ||
      !Number.isSafeInteger(day) ||
      day < 1 ||
      day > farm.day
    )
      continue;
    if (
      Math.floor((day - 1) / 7) % 4 !== id % 4 ||
      !(farm.gathered[pressStops[Math.floor(id / 4)]] > 0)
    )
      continue;
    good[id] = day;
  }
  farm.pressed = good;
}
