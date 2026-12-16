// Offline comparison with the private TSV. No prose, paths or player data
// are written to a build or copied into the game by this command.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dialogue } from '../../../src/revamp/careers/requests/form.js';
import { requests, requestsById } from '../../../src/revamp/careers/requests/list.js';
import { checks } from '../../../src/revamp/careers/requests/checks.js';
import { checkHarakat, checkMechanical } from '../check-arabic.mjs';
const file = process.argv[2];
assert(file, 'Pass the local path to 11-List-6-work.tsv');
const [, ...rows] = readFileSync(file, 'utf8').trimEnd().split(/\r?\n/);
const source = new Map(
  rows.map((row) => {
    const [id, world, , , units, found] = row.split('\t');
    return [id, { world, units: Number(units), hidden: found === 'find' }];
  })
);
assert.equal(source.size, 256);
assert.equal(requests.length, requestsById.size);
const all = [];
let found = 0,
  checksInUse = 0;
for (const r of requests) {
  const item = source.get(r.id);
  assert(item, r.id);
  assert.equal(r.world, item.world, r.id);
  assert.equal(!!r.source, item.hidden, r.id);
  assert.equal(item.units, r.family === 'Letters' ? 1 : 2, r.id);
  if (r.source) found++;
  if (r.check) checksInUse++;
  const extra = r.check
    ? [
        r.check.speech,
        ...(r.check.further || []).map((v) => v.speech),
        ...r.check.options.filter((q) => typeof q !== 'string'),
      ]
    : [];
  for (const l of [...dialogue(r), ...(r.closings || []), ...extra])
    all.push({ id: r.id, text: l.ar });
}
assert.equal(Object.keys(checks).length, checksInUse);
assert.deepEqual(checkMechanical(all), []);
assert.deepEqual(Object.values(checkHarakat(all)).flat(), []);
function count(seq) {
  const result = {};
  for (const id of seq) {
    const family = id.split('-')[0];
    result[family] = (result[family] || 0) + 1;
  }
  return result;
}
console.log({
  adapted: requests.length,
  byGroup: count(requestsById.keys()),
  source: count(source.keys()),
  hidden: found,
  checks: checksInUse,
  dialogue: requests.length * 10,
  closings: requests.reduce((n, r) => n + (r.closings?.length || 0), 0),
  hearings: requests.filter((r) => r.check?.further).length,
  allDrafts: all.length,
  distinctDrafts: new Set(all.map((q) => q.text)).size,
});
