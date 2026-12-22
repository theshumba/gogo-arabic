import { test } from 'node:test';
import assert from 'node:assert/strict';
import './forecast.js';

function record(work, serials, classics = 0) {
  const [a, b, c, d, e, f] = work;
  const writing = [];
  writing[2] = ['', 216, 216 + serials, 264];
  writing[4] = ['', 80, 80 + a + b + c + d + classics, 176];
  writing[8] = ['', 120, 120 + e + f, 192];
  return { work, writing };
}
test('Count each remaining subject once and allow four desks to run together', () => {
  const start = record([11, 1, 0, 14, 27, 1], 36);
  const view = globalThis.harbourForecast(start);
  assert.deepEqual(
    view.lanes.map((x) => x.count),
    [44, 19, 19, 32]
  );
  assert.equal(view.count, 114);
  assert.equal(view.classics, 12);
  assert.equal(view.low, 21 * 8 + 23 * 30);
  assert.equal(view.high, 21 * 14 + 23 * 60);
  const move = globalThis.harbourForecast(record([11, 2, 0, 14, 27, 1], 36));
  assert.equal(move.count, 113);
  assert.equal(move.low, view.low);
  assert.equal(move.high, view.high);
});
test('The longest desk can change, time alone never makes progress', () => {
  const start = record([20, 20, 19, 24, 47, 24], 48, 11);
  assert.deepEqual(
    globalThis.harbourForecast(start),
    globalThis.harbourForecast({ ...start, stamp: '2099-01-01T00:00:00Z' })
  );
  const { low, high, count, classics } = globalThis.harbourForecast(start);
  assert.deepEqual([low, high, count, classics], [30, 55, 2, 1]);
  const ready = globalThis.harbourForecast(record([20, 20, 20, 24, 48, 24], 48));
  assert.deepEqual([ready.low, ready.high, ready.count, ready.classics], [0, 0, 0, 12]);
});
test('Bad, stale or missing tallies cannot produce a countdown', () => {
  assert.equal(globalThis.harbourForecast({}), null);
  const stale = record([11, 1, 0, 14, 27, 1], 36);
  stale.writing[8][2] += 1;
  assert.equal(globalThis.harbourForecast(stale), null);
  assert.equal(globalThis.harbourForecast(record([20, 21, 20, 24, 48, 24], 48)), null);
  assert.equal(globalThis.harbourForecast(record([20, 20, 20, 24, 48, 24], 48, 13)), null);
});

test('Solo writing adds each list once and excludes the twelve classical readings', () => {
  const recordNow = record([20, 20, 14, 24, 48, 9], 48);
  const one = globalThis.harbourForecast({ ...recordNow, writers: 1 });
  assert.deepEqual(
    [one.count, one.classics, one.low, one.high],
    [21, 12, 15 * 30 + 6 * 30, 15 * 60 + 6 * 55]
  );
  const team = globalThis.harbourForecast({ ...recordNow, writers: 4 });
  assert.equal(team.low, 15 * 30);
  assert.equal(team.high, 15 * 60);
  assert.equal(globalThis.harbourForecast({ ...recordNow, writers: 0 }), null);
});
