import { plinth, engraving, room, view } from './arcade.js';
import { fittings } from './plans.js';
import { make, scale } from './fixtures.js';
export { view };
export function back(ctx, id, take) {
  const g = engraving(ctx, id, take);
  room(g, 0);
  // Behind the controls, two iron pipes link the three work stations.
  for (const y of [83, 95]) {
    g.r(31, y, 258, 8, 'ink');
    g.r(31, y + 1, 258, 5, 'earth');
    g.row(31, y + 1, 258, 'peach');
    g.row(31, y + 2, 258, 'clay');
    for (let x = 34; x < 292; x += 24) {
      g.r(x, y - 1, 7, 10, 'ink');
      g.r(x + 1, y, 5, 8, 'burnt');
      g.row(x + 1, y + 1, 5, 'gold');
      g.dot(x + 4, y + 4, 'paper');
    }
  }
  for (const x of [59, 160, 261]) plinth(g, x);
}
export function paint(ctx, panel, state, amounts = state, t = 0, bg = null, take = null) {
  if (bg) ctx.drawImage(bg, 0, 0);
  else back(ctx, panel.id, take);
  const g = engraving(ctx, panel.id, take);
  const instruments = fittings(panel.id);
  instruments.forEach((key, i) => {
    const x = 59 + i * 101;
    const partner =
      key === 'hour'
        ? instruments.indexOf('quarter')
        : key === 'quarter'
          ? instruments.indexOf('hour')
          : -1;
    make(
      g,
      x,
      key,
      Math.max(0, Math.min(panel.caps[i], amounts[i])),
      panel.caps[i],
      t,
      amounts[partner]
    );
    scale(g, x, state[i], panel.caps[i], panel.last[i]);
    g.record(panel.labels[i], x - 38, 18, 77, 113);
    g.record(panel.labels[i] + ' and target', x - 33, 136, 67, 29);
  });
}
