import { readFileSync, writeFileSync, mkdirSync, renameSync } from 'node:fs';
import { homedir } from 'node:os';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';
import { books as cases } from '../../../src/revamp/reading/bindings.js';
import { books as evenings } from '../../../src/revamp/evenings/catalogue.js';
import { serials } from '../../../src/revamp/evenings/tales/serials.js';
import { writers } from '../../../src/revamp/letters/threads.js';
import { topics } from '../../../src/revamp/conversations/table.js';
import { titles, openVolume } from '../../../src/revamp/bookshelf/volumes.js';
import { works } from '../../../src/revamp/writers/cases.js';
import { requests } from '../../../src/revamp/careers/requests/list.js';
import { ids as mumEvenings, occasions } from '../../../src/revamp/mumsRoad/archive.js';
import { ids as episodeIds } from '../../../src/revamp/episodes/archive.js';
import { ids as roads } from '../../../src/revamp/threeRoads/archive.js';
import { ids as handwriting } from '../../../src/revamp/hands/archive.js';
import { limits } from '../../../src/revamp/inquiry/progress.js';
import { docket, readMatter } from '../../../src/revamp/inquiry/docket.js';
import './forecast.js';
import { measureShelf } from './ribbons.mjs';
const dir = dirname(fileURLToPath(import.meta.url));
const text = (f) => readFileSync(resolve(dir, f), 'utf8');
const b64 = (f) => readFileSync(resolve(dir, '../../../public/assets', f)).toString('base64');
const state = JSON.parse(text('progress.json'));
const totals = [182, 160, 264, 180, 176, 256, 248, 192, 192];
const books = await Promise.all(titles.map(openVolume));
const subjects = [
  [
    'STO-LIB-3',
    'STO-PAL-6',
    ...mumEvenings,
    ...Object.keys(occasions),
    ...handwriting,
    ...roads,
    ...episodeIds.filter((id) => !['STO-LIB-3', 'STO-PAL-6'].includes(id)),
  ],
  cases.filter((b) => b.source?.startsWith('CAS-')).map((b) => b.source),
  [
    ...evenings.map((b) => b.id),
    ...Object.entries(serials)
      .filter(
        ([, nights]) =>
          nights.length === 24 && nights.every((n) => n.pages.length && n.questions.length)
      )
      .map(([id]) => id),
  ],
  writers.flatMap((w) => w.stories.map((s) => s.id)),
  books.map((b) => b.id),
  requests.map((r) => r.id),
  topics.map((t) => t.id),
  works.map((w) => w.id),
  [
    ...Object.keys(limits),
    ...(await Promise.all(docket.map((c) => readMatter(c.id)))).map((m) => m.id),
  ],
];
assert.equal(state.steps.length, 8);
assert.equal(state.writing.length, 9);
state.steps.forEach(([, s]) => {
  assert.equal(s.length, 8);
  assert(s.every((t) => /^[PBW] [^<>]+$/u.test(t)));
});
assert(!state.next || Date.parse(state.next[1]) > Date.parse(state.next[0]));
for (const [i, [key, live, done, total]] of state.writing.entries()) {
  assert(
    total === totals[i] &&
      Number.isInteger(live) &&
      Number.isInteger(done) &&
      live >= 0 &&
      live <= done &&
      done <= total,
    key
  );
  if (subjects[i])
    assert(
      new Set(subjects[i].filter(Boolean)).size >= done,
      key + ' is ahead of the local catalogue'
    );
}
const forecast = globalThis.harbourForecast(state);
assert(forecast, 'Forecast has conflicting writing counts');
for (const [index, prefix] of ['SHE-5-', 'SHE-6-', 'SHE-7-', 'CIR-', 'HRG-', 'INQ-'].entries()) {
  const ids = new Set(subjects[index < 4 ? 4 : 8]);
  for (let i = 1; i <= state.work[index]; i++) {
    const id = prefix + String(i).padStart(2, '0');
    assert(ids.has(id), id + ' missing from the catalogue');
  }
}
assert.equal(
  forecast.count + forecast.classics,
  state.writing.reduce((a, row) => a + row[3] - row[2], 0)
);
if (state.boat) {
  const ship = state.boat;
  assert(ship.base === state.release && [1, 2].includes(ship.stage));
  assert(ship.counts.length === state.writing.length);
  ship.counts.forEach((n, i) =>
    assert(Number.isInteger(n) && n >= state.writing[i][1] && n <= state.writing[i][2])
  );
  const waiting = state.steps
    .flatMap((row) => row[1])
    .filter((s) => s[0] === 'B')
    .map((s) => s.slice(2));
  assert(ship.features.every((t) => waiting.includes(t)));
}
if (state.batch) {
  const [name, done, total, step] = state.batch;
  assert(name && [done, total, step].every(Number.isSafeInteger));
  assert(
    done >= 0 && done <= total && step > 0 && total > 0 && total % step === 0 && total / step <= 20
  );
  if (name === 'Headworks faults') {
    const { faults } = await import('../../../src/revamp/vault/faults/cabinet.js');
    const { diagram } = await import('../../../src/revamp/vault/faults/instrument.js');
    assert(done <= faults.length && new Set(faults.map((p) => p.id)).size === faults.length);
    assert(faults.slice(0, done).every((p) => diagram(p).par.length >= 4));
  }
}
let lastStamp = Date.parse(state.stamp);
for (const [stamp, rev, title, note, score, drafts, live] of state.trail) {
  assert(Date.parse(stamp) < lastStamp && /^[0-9a-f]{8}$/.test(rev) && title && note);
  assert([score, drafts, live].every((x) => Number.isInteger(x) && x >= 0));
  assert(score <= 64 && drafts <= 1850 && live <= drafts);
  lastStamp = Date.parse(stamp);
}
if (state.inventory) {
  const [release, ...rows] = state.inventory;
  assert.equal(release, state.release, 'Inventory is from a different release');
  assert.equal(new Set(rows.map(([k]) => k)).size, rows.length);
  for (const [name, r, m] of rows)
    assert(name && r > 0 && m >= 0 && [r, m].every(Number.isSafeInteger));
}
if (state.lengths)
  assert.deepEqual(
    state.lengths,
    await measureShelf(state),
    'Refresh the shelf lengths with the current chapters'
  );
const all = state.steps.flatMap(([, s]) => s);
const pieces = state.writing.map((r) => r[2]).reduce((s, n) => s + n);
console.log(
  all.filter((s) => s[0] !== 'W').length,
  'of',
  all.length,
  'milestones.',
  pieces,
  'of',
  totals.reduce((s, n) => s + n),
  'adaptations.'
);
const html = text('index.html')
  .replace(
    '<link rel="stylesheet" href="board.css">',
    () =>
      '<style>' +
      text('board.css').replace(
        '/assets/fonts/PixeloidSans.ttf',
        'data:font/ttf;base64,' + b64('fonts/PixeloidSans.ttf')
      ) +
      '</style>'
  )
  .replace('/assets/opening/people.png', 'data:image/png;base64,' + b64('opening/people.png'))
  .replace(
    '<script src="forecast.js"></script>',
    () => '<script>' + text('forecast.js') + '</script>'
  )
  .replace('<script src="road.js"></script>', () => '<script>' + text('road.js') + '</script>')
  .replace(
    '<script src="board.js"></script>',
    () =>
      '<script>window.harbourSnapshot=' +
      JSON.stringify(state).replaceAll('<', '\\u003c') +
      ';\n' +
      text('board.js') +
      '</script>'
  );
assert(html.includes('harbourSnapshot=') && !html.includes('src="/assets'));
const root = resolve(process.env.GOGO_HARBOUR_DIR || homedir() + '/Desktop');
mkdirSync(root, { recursive: true });
const file = resolve(root, 'GoGo-Arabic-Progress.html');
writeFileSync(file + '.new', html);
renameSync(file + '.new', file);
console.log(file);
