// Individual choice pictures use the same single-pixel brushes as the class.
// The dials are teaching diagrams with even quarter marks, not timekeepers.
import { studio } from '../art/folio/paper.js';
export const badgeSize = [60, 48];
export function drawChoice(plot, id, i, take, offset = 0) {
  const g = studio(
      (x, y, w, h, c) => plot(x + offset, y, w, h, c),
      'oasis',
      (o) => take?.({ ...o, x: o.x + offset })
    ),
    { r, line, oval, dot, record } = g;
  function dish() {
    oval(30, 26, 24, 21, 'ink');
    oval(29, 25, 24, 21, 'earth');
    oval(29, 23, 24, 21, 'ink');
    oval(29, 23, 23, 20, 'gold');
    oval(29, 23, 22, 19, 'bank');
    oval(29, 23, 21, 18, 'blue');
    oval(29, 23, 19, 16, 'ink');
    for (let k = 0; k < 24; k++) {
      const angle = (k * Math.PI) / 12;
      r(28 + 20.5 * Math.cos(angle), 22 + 17.5 * Math.sin(angle), 2, 2, k % 2 ? 'pool' : 'spray');
    }
    oval(29, 23, 18, 15, 'lake');
    oval(29, 24, 17, 14, 'pool');
    r(13, 7, 4, 1, 'white');
    dot(11, 8, 'white');
    r(37, 4, 2, 1, 'paper');
  }
  function loaf(n) {
    dish();
    record('A loaf split into ' + n + ' equal shares', 5, 2, 49, 44);
    for (let y = -14; y <= 14; y++)
      for (let x = -17; x <= 17; x++) {
        const length = Math.hypot(x / 17, y / 14);
        if (length > 1) continue;
        const a = (Math.atan2(y / 14, x / 17) + Math.PI * 2.5) % (2 * Math.PI);
        const slice = (a * n) / (2 * Math.PI);
        const d = (Math.min(slice % 1, 1 - (slice % 1)) * Math.max(length, 0.04) * 100) / n;
        const crust = length > 0.91;
        const seed = (x * x + 7 * y * y + x * y * 7 + 34 * y + 2101) % 39 === 0;
        const share = slice < 1;
        const colour =
          d < 0.85
            ? 'ink'
            : d < 1.55
              ? share
                ? 'paper'
                : 'clay'
              : crust
                ? share
                  ? 'saffron'
                  : 'burnt'
                : share
                  ? seed
                    ? 'gold'
                    : length > 0.79
                      ? 'sand'
                      : 'chalk'
                  : seed
                    ? 'burnt'
                    : length > 0.77
                      ? 'burnt'
                      : 'clay';
        dot(29 + x, 23 + y, colour);
      }
    for (let a = 0; a < 6; a++) {
      const angle = ((a + 1) * Math.PI * 2) / (7 * n);
      dot(29 + Math.sin(angle) * 9, 23 - Math.cos(angle) * 8, 'saffron');
    }
  }
  function dial(time) {
    record('Brass sundial for ' + time, 5, 2, 49, 44);
    dish();
    oval(29, 23, 19, 17, 'earth');
    oval(29, 23, 18, 16, 'gold');
    oval(29, 23, 17, 15, 'sand');
    oval(29, 22, 16, 14, 'chalk');
    const angle = (hour) => ((hour - 12) * Math.PI) / 12;
    for (let k = 0; k <= 48; k++) {
      const a = angle(6 + k * 0.25);
      const inner = k % 2 ? 16 : k % 4 ? 14 : 12;
      line(
        29 + inner * Math.sin(a),
        23 - (inner - 1) * Math.cos(a),
        29 + 17 * Math.sin(a),
        23 - 15 * Math.cos(a),
        'earth'
      );
    }
    for (const k of [6, 9, 12, 15, 18]) {
      const a = angle(k);
      r(28 + 17 * Math.sin(a), 22 - 15 * Math.cos(a), 2, 2, 'red');
    }
    const a = angle(time);
    line(30, 24, 29 + 16 * Math.sin(a), 23 - 14 * Math.cos(a), 'burnt', 2);
    line(29, 23, 29 + 16 * Math.sin(a), 23 - 14 * Math.cos(a), 'ink', 2);
    oval(29, 25, 5, 2, 'earth');
    r(27, 23, 5, 3, 'gold');
    r(26, 25, 7, 1, 'saffron');
    for (let d = 0; d <= 6; d++) {
      r(29, 23 + d, 1 + d, 1, 'earth');
      if (d >= 1) r(30, 23 + d, d, 1, 'saffron');
    }
    r(29, 23, 1, 7, 'white');
    r(29, 30, 7, 1, 'burnt');
    for (let k = 0; k < 3; k++) r(25 + k * 3, 34, 2, 1, 'clay');
  }
  if (id === 'PAT-047') loaf(i + 2);
  if (id === 'PAT-048') dial(8 + i * 1.25);
}
