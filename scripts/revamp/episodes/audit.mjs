import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { stories } from '../../../src/revamp/episodes/stories/index.js';
import { ids, choices } from '../../../src/revamp/episodes/archive.js';
import { checkHarakat, checkMechanical, checkVerses, readQuran } from '../check-arabic.mjs';
const source = readFileSync(process.argv[2], 'utf8')
  .trim()
  .split(/\r?\n/u)
  .map((row) => row.split('\t'))
  .filter(([k]) => /^(STO|MAS)-/u.test(k));
assert.equal(source.length, 56);
assert.deepEqual(
  stories.map((e) => e.id),
  ids
);
let caption = 0,
  page = 0,
  write = 0,
  replies = 0;
const texts = [],
  safe = (s) => s.replace(/’/gu, "'").trim().toLowerCase();
for (const s of stories) {
  const { id } = s,
    row = source.find(([k]) => k === id);
  assert.equal(row[1], s.world);
  assert.equal(safe(row[2]), safe(s.title));
  const seen = new Set();
  function count(text, en) {
    assert(text && en && !/\p{Script=Arabic}/u.test(en), id + ' ' + text);
    texts.push({ id, text });
    let n = 0;
    for (const sentence of text.split(/[؟.!]/u)) {
      const words = sentence.match(/[\p{Script=Arabic}\p{M}]+/gu) || [],
        phrase = words.join(' ').normalize();
      if (!seen.has(phrase)) n += words.length;
      seen.add(phrase);
    }
    return n;
  }
  let talk = 0,
    read = 0,
    wrote = 0,
    turns = 0;
  for (const t of s.turns) {
    if (t.kind === 'talk') {
      turns++;
      talk += count(...t.text);
      assert(t.answers.length >= 2);
    }
    if (t.kind === 'paper') read += count(...t.text);
    if (t.kind === 'line') wrote += count(...t.text);
  }
  for (const t of s.turns) {
    let miss = false;
    for (const a of t.answers) {
      assert(a.effect);
      count(...a.text);
      if (!a.ok) miss = true;
      else assert(!miss);
    }
  }
  for (const [ar, tr, en] of s.words) {
    assert(tr);
    count(ar, en);
  }
  count(...s.coda);
  const shape = s.turns
    .map((t) => (t.kind === 'talk' ? t.answers.filter((a) => a.ok).length : 1))
    .join('');
  assert.equal(choices[id], shape, id);
  console.log(id, { talk, read, wrote, turns });
  if (talk < (s.master ? 320 : 240) || read < 45 || turns < (s.master ? 15 : 10) || wrote < 5)
    process.exitCode = 1;
  caption += talk;
  page += read;
  write += wrote;
  replies += turns;
}
assert.deepEqual(checkMechanical(texts), []);
for (const [field, list] of Object.entries(checkHarakat(texts))) assert.deepEqual(list, [], field);
const soft = checkVerses(texts, readQuran()).unreferenced;
console.log({ caption, page, write, replies, soft });
