import { paintDisplay, displayFor } from '../../../src/revamp/careers/requests/samples.js';
import { paintSlip } from '../../../src/revamp/careers/requestArt.js';
import { requests } from '../../../src/revamp/careers/requests/list.js';
import { save, scene, finish } from '../life/estateProof.mjs';
import assert from 'node:assert/strict';
assert(process.env.GOGO_ESTATE_PROOF);
const rows = requests.filter((r) => displayFor(r.id, 0));
const offset = (things, x = 2, y = 2) =>
  things.map((t) => ({ ...t, x: t.x + x / 16, y: t.y + y / 16 }));
for (let i = 0; i < rows.length; i += 8) {
  const group = rows.slice(i, i + 8),
    now = scene(320, 44 * group.length),
    old = scene(320, 44 * group.length),
    a = [],
    b = [];
  for (const [n, q] of group.entries())
    for (let k = 0; k < 2; k++) {
      const u = 160 * k,
        v = n * 44;
      a.push(...paintSlip(old, { kind: q.kind, branch: k, stage: 3 }, u, v + 3));
      b.push(...paintDisplay(now, displayFor(q.id, k), u, v));
    }
  const name = 'case-' + (i / 8 + 1);
  for (const [device, z] of [
    ['phone', 1],
    ['laptop', 2],
    ['monitor', 4],
  ]) {
    save(name + '-' + device + '-before', [old], 1, z, offset(a));
    save(name + '-' + device + '-after', [now], 1, z, offset(b));
  }
  save(name + '-compare', [old, now], 2, 2, [...offset(a), ...offset(b, 326)]);
}
finish();
