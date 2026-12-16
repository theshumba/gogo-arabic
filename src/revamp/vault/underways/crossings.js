// Each house builds its bridges out of a local trade. A player who walks
// the span ties the next reserve to that crossing, unlike a remote call.
export const spanKinds = [
  ['Copper grates', 'The first grate on each span cools the bearings.'],
  ['Ash boards', 'A new shutter span buys a three-beat guard.'],
  ['Iron runners', 'Every new rail section powers the priority bench.'],
  ['Canvas pontoons', 'The wind on a fresh pontoon lifts the other benches.'],
  ['Night tiles', 'A new moon tile keeps one crest away.'],
  ['Rope slings', 'Walking a fresh line sets the brake.'],
  ['Sun glass', 'A new pane replenishes bench power.'],
  ['Crane tracks', 'The first wheel on a new track brings parts.'],
  ['Dyed mosaics', 'A fresh tile brings water to cool the bearings.'],
  ['Mail rails', 'The first crossing passes a charge to all four benches.'],
];
export function onCrossing(r, m) {
  const tile = r.pos;
  if (!m.planks.has(tile) || m.footing.has(tile) || r.crossed.includes(tile)) return;
  const kind = r.config.machine % 10;
  const span = m.links.find((group) => group.includes(tile));
  if (!span) return;
  r.crossed.push(...span);
  if (kind === 0 || kind === 8) {
    r.heat = 0;
    r.parts = 3;
  }
  if (kind === 1 || kind === 4) {
    r.guard = 4;
    if (kind === 4) r.hold++;
  }
  if (kind === 2 || kind === 6) r.teams[r.focus].work = 100;
  if (kind === 3 || kind === 9)
    r.teams.forEach((t, i) => {
      if (kind === 9 || i !== r.focus) t.work = Math.min(100, t.work + 20);
    });
  if (kind === 5) {
    r.brake = true;
    r.loose = false;
  }
  if (kind === 7) {
    r.parts = 3;
    r.teams[r.focus].work = Math.min(100, r.teams[r.focus].work + 40);
  }
  r.note = spanKinds[kind][1];
}
export function spanSurface(k, shape, x, y, side, added, seed) {
  const { b, box, oval } = k;
  const rect = (u, v, w, h, c) => (side ? b(x + u, y + v, w, h, c) : b(x + v, y + u, h, w, c));
  if (added) {
    for (let j = 0; j < 4; j++) {
      rect(j * 4, 1, 3, 14, 'jade');
      rect(j * 4, 2, 1, 12, 'lemon');
    }
    return;
  }
  switch (shape) {
    case 0:
      rect(0, 1, 16, 14, 'bark');
      for (let i = 1; i < 16; i += 4) rect(i, 2, 2, 12, 'oak');
      for (const j of [1, 6, 12]) {
        rect(0, j, 16, 2, 'grain');
        rect(0, j, 16, 1, 'straw');
      }
      break;
    case 1:
    case 5:
      for (let i = 0; i < 4; i++) {
        rect(4 * i, 1, 3, 14, (seed + i) % 4 ? 'oak' : 'grain');
        rect(i * 4, 2, 1, 12, 'straw');
      }
      if (shape === 5)
        for (const v of [2, 12])
          for (let j = 0; j < 16; j += 2) rect(j, v + (j % 3 === 0 ? 1 : 0), 2, 2, 'cream');
      break;
    case 2:
    case 7:
    case 9:
      for (let i = 0; i < 3; i++) rect(1 + i * 5, 1, 4, 14, shape === 2 ? 'ironMid' : 'grain');
      for (const i of [2, 11]) {
        rect(0, i, 16, 3, shape === 7 ? 'grain' : 'iron');
        rect(0, i, 16, 1, shape === 7 ? 'straw' : 'silver');
      }
      break;
    case 3:
      for (let i = 0; i < 2; i++) {
        rect(i * 8, 2, 7, 12, 'ivory');
        rect(i * 8, 11, 7, 3, 'sand');
        rect(i * 8, 5, 7, 2, 'blue');
      }
      break;
    case 4:
    case 6:
      rect(0, 1, 16, 14, shape === 4 ? 'indigo' : 'sky');
      for (const j of [1, 13]) rect(0, j, 16, 1, 'ivory');
      if (shape === 4) {
        oval(x + 8, y + 8, 4, 4, 'gold');
        oval(x + 10, y + 6, 3, 4, 'indigo');
      } else for (let j = 0; j < 9; j++) rect(1 + j, 10 - j, 3, 1, 'white');
      break;
    case 8:
      for (let i = 0; i < 2; i++)
        for (let j = 0; j < 2; j++) {
          const u = x + 8 * i,
            v = y + 8 * j;
          box(u, v, 8, 8, i === j ? 'coral' : 'iris', 'umber');
          b(u + 3, v + 3, 2, 2, 'cream');
        }
      break;
  }
  for (const i of [2, 12]) for (const j of [2, 12]) b(x + i, y + j, 1, 1, 'ink');
}
