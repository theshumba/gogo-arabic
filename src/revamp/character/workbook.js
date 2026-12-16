// The work record lives inside character-v1. Opening an old wardrobe is
// read only. The first edit creates this section along with the old fields.
const count = (v, max = 999999, otherwise = 0) =>
  Number.isSafeInteger(v) && v >= 0 && v <= max ? v : otherwise;
const validId = (v) => count(v, 23, -1) >= 0;
export const blankWork = () => ({
  stock: [1, 1, 1, 1],
  parts: {},
  records: {},
  contacts: 0,
  seals: 0,
  next: null,
  light: 0,
  careful: true,
  active: null,
});
const cargo = (ids) =>
  Array.isArray(ids) && ids.length <= 3 && ids.every(validId) ? [...ids] : [];
function cleanTrip(raw) {
  if (!validId(raw?.id) || count(raw.pos, 3455, -1) === -1) return null;
  const t = {
    id: raw.id,
    pos: raw.pos,
    dir: ['up', 'right', 'left', 'down'].includes(raw.dir) ? raw.dir : 'down',
    bag: cargo(raw.bag),
    shelf: cargo(raw.shelf),
    choice: count(raw.choice, 1, -1),
    moves:
      Array.isArray(raw.moves) &&
      raw.moves.length <= 48 &&
      raw.moves.every((v) => count(v, 4, -1) >= 0)
        ? raw.moves.slice()
        : [],
  };
  for (const [key, max] of Object.entries({
    steps: 999999,
    rests: 99999,
    energy: 99,
    drive: 99,
    pads: 99,
    safe: 99,
    charge: 40,
    heat: 40,
    straps: 2,
    assist: 8,
    scrap: 4,
    scuffs: 9999,
    tools: 9999,
    checks: 9999,
    greetings: 0xffffff,
    seals: 0xffffff,
  }))
    t[key] = count(raw[key], max);
  return t;
}
export function readWork(raw) {
  const w = blankWork();
  if (!raw || typeof raw !== 'object') return w;
  w.light = count(raw.light, 2);
  w.contacts = count(raw.contacts, 0xffffff);
  w.seals = count(raw.seals, 0xffffff) & w.contacts;
  w.careful = raw.careful !== false;
  if (validId(raw.next)) w.next = raw.next;
  if (Array.isArray(raw.stock) && raw.stock.length === 4)
    w.stock = w.stock.map((_, i) => count(raw.stock[i], 99999));
  for (let i = 0; i < 70; i++) {
    const v = raw.parts?.[i];
    if (!v || typeof v !== 'object') continue;
    const path = count(v.path, 2);
    w.parts[i] = {
      wear: count(v.wear, 20),
      uses: count(v.uses),
      path,
      master: path > 0 && v.master === true,
    };
  }
  for (let i = 0; i < 24; i++) {
    const r = raw.records?.[i];
    if (!count(r?.visits)) continue;
    const choice = count(r.choice, 1),
      mask = count(r.mask, 3) | (1 << choice);
    w.records[i] = { visits: r.visits, best: count(r.best), choice, mask };
  }
  w.active = cleanTrip(raw.active);
  if (w.active) w.active.seals &= w.active.greetings & w.seals;
  return w;
}
