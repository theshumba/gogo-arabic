import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { topics, place, pupils, byId, rooms } from '../../../src/revamp/conversations/table.js';
// A supplied manuscript index is local read-only TSV. Never interpret it as code.
if (process.env.GOGO_TALK_INDEX) {
  const entries = new Map(
    readFileSync(process.env.GOGO_TALK_INDEX, 'utf8')
      .trim()
      .split(/\r?\n/)
      .slice(1)
      .map((line) => line.split('\t').slice(0, 2))
  );
  for (const t of topics) assert.equal(entries.get(t.id), place[t.region], t.id);
  for (const p of pupils) assert.equal(entries.get(p.id), 'all', p.id);
  if (process.argv.includes('--complete')) assert.equal(entries.size, byId.size + pupils.length);
}
const exact = { DEB: 100, MED: 36, TAL: 64, TEA: 48 };
const written = new Map(),
  pupilsSeen = new Set();
let words = 0,
  more = 0,
  claims = 0,
  supported = 0,
  lines = 0;
const add = (line, t) => {
  lines++;
  const wordsIn = line.ar.split(/\s+/);
  assert(
    wordsIn.every((w) => /[\u064b-\u0652]/u.test(w)),
    t.id
  );
  words += wordsIn.length;
  const users = written.get(line.ar) ?? [];
  users.push(t.id);
  written.set(line.ar, users);
};
for (const kind of Object.keys(rooms)) {
  const list = topics.filter((t) => t.kind === kind);
  if (process.argv.includes('--complete')) assert.equal(list.length, exact[kind]);
  console.log(kind, list.length, 'topics');
  for (const t of list) {
    for (const side of t.sides) {
      if (side.pupil) pupilsSeen.add(side.pupil.id);
      for (const line of [side.voice, side.clue, side.meaning, side.reply, side.test]) add(line, t);
      claims++;
      supported += Number(side.supported);
    }
    for (const line of t.more) {
      more++;
      add(line, t);
    }
  }
}
console.log({
  topics: topics.length,
  visits: topics.length * 2,
  learners: pupilsSeen.size,
  claims,
  supported,
  extraPages: more,
  lines,
  words,
});
const repeats = [...written.entries()].filter(([, ids]) => ids.length > 1);
console.log('Reused lines', repeats.length);
if (process.argv.includes('--repeated')) console.log(repeats);
