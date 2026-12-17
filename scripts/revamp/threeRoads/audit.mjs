import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { stories } from '../../../src/revamp/threeRoads/stories/index.js';
import { versions } from '../../../src/revamp/threeRoads/versions.js';
import { ids } from '../../../src/revamp/threeRoads/archive.js';
import { errands } from '../../../src/revamp/threeRoads/errands.js';
import { orders } from '../../../src/revamp/threeRoads/orders.js';
import { checkHarakat, checkMechanical, checkVerses, readQuran } from '../check-arabic.mjs';
const file = process.argv[2];
assert(file, 'Pass the private story list');
const source = readFileSync(file, 'utf8')
  .split(/\r?\n/u)
  .map((row) => row.split('\t'))
  .filter((r) => r[0].startsWith('ROA-'));
assert.equal(source.length, 18);
assert.deepEqual(
  stories.map((s) => s.id),
  ids
);
const names = (s) => s.replace(/’/gu, "'").trim().toLowerCase();
const texts = [];
let voice = 0,
  reading = 0,
  choices = 0,
  writing = 0;
for (const s of stories) {
  const { id } = s;
  const evidence = source.find((r) => r[0] === id);
  assert(evidence, id);
  assert.equal(evidence[1], s.world, id);
  assert.equal(names(evidence[2]), names(s.title), id);
  const seen = new Set();
  function register(text, en) {
    assert(text && en && !/\p{Script=Arabic}/u.test(en), id + ' ' + text);
    texts.push({ id, text });
  }
  function count(text, en) {
    register(text, en);
    const words = text.match(/[\p{Script=Arabic}\p{M}]+/gu);
    const key = words.join(' ').normalize();
    if (seen.has(key)) return 0;
    seen.add(key);
    return words.length;
  }
  let talk = 0,
    read = 0,
    wrote = 0,
    replies = 0;
  for (const [ar, tr, en] of s.words) {
    assert(tr);
    register(ar, en);
  }
  assert.equal(s.parts.length, 6);
  for (const part of s.parts) {
    for (const pair of part.document) read += count(...pair);
    for (const q of part.talk) {
      replies++;
      talk += count(q.ar, q.en);
      assert(q.options[0].good);
      for (const a of q.options) {
        register(a.text, a.say);
        assert(a.effect);
      }
    }
    wrote += count(...part.line);
  }
  for (const job of Object.values(errands[s.id]).flatMap((job) =>
    job.instead ? [job, job.instead] : [job]
  )) {
    if (job.kind === 'amend') {
      for (const pair of job.steps) register(...pair);
      for (const pair of job.sides.flat()) register(...pair);
      continue;
    }
    for (const pair of job.options || [job.left, job.right]) register(...pair);
    if (job.kind === 'watch') {
      assert.equal(job.target.length, job.steps.length * job.take);
      assert.equal(job.marks.length, job.options.length);
      assert(job.target.every((i) => job.options[i]));
      for (const row of job.steps) register(...row);
    }
    if (job.kind === 'relay' || job.kind === 'door') {
      assert.equal(job.steps.length, job.target.length);
      for (const pair of job.steps) register(...pair);
    }
  }
  const order = orders[s.id];
  for (const turn of order.rounds) {
    register(turn.ar, turn.en);
    for (const row of turn.choices) register(...row);
  }
  register(...order.ending);
  for (const side of Object.values(versions[id] || {})) {
    for (const [i, turn] of Object.entries(side.replace)) {
      register(turn.ar, turn.en);
      for (const row of turn.choices) register(...row);
      assert.equal(turn.right, order.rounds[i].right);
    }
    register(...side.ending);
  }
  console.log(id, { talk, read, replies, wrote });
  assert(talk >= 900 && read >= 490 && replies >= 24 && wrote >= 63, id);
  voice += talk;
  reading += read;
  choices += replies;
  writing += wrote;
}
assert.deepEqual(checkMechanical(texts), []);
for (const [field, findings] of Object.entries(checkHarakat(texts)))
  assert.deepEqual(findings, [], field);
const soft = checkVerses(texts, readQuran());
if (soft.unreferenced.length) console.log('Review individually', soft.unreferenced);
console.log({
  episodes: ids.length,
  captionWords: voice,
  reading,
  choices,
  writing,
  rows: texts.length,
  soft: soft.unreferenced.length,
});
