import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { stories } from '../../../src/revamp/episodes/stories/index.js';
import { turnFor } from '../../../src/revamp/episodes/text.js';
import { letters } from '../../../src/revamp/episodes/letters.js';
import { taskFor } from '../../../src/revamp/episodes/actions.js';
import { ids, choices, limits } from '../../../src/revamp/episodes/archive.js';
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
  const switches = new Set();
  for (const [i, base] of s.turns.entries()) {
    const keys = new Set();
    for (const alt of base.variations ?? []) {
      assert.equal(base.kind, alt.kind);
      assert.equal(base.answers.filter((a) => a.ok).length, alt.answers.filter((a) => a.ok).length);
      assert(!keys.has(alt.which));
      assert.equal(alt.from, base.variations[0].from);
      keys.add(alt.which);
      switches.add(alt.from);
      count(...alt.text);
      let miss = false;
      for (const a of alt.answers) {
        assert(a.effect);
        count(...a.text);
        if (!a.ok) miss = true;
        else assert(!miss);
      }
    }
    const max = limits[id]?.[i];
    if (!max) continue;
    for (const option of ['0', '1', '2', '3']) {
      const route = choices[id]
        .slice(0, i)
        .split('')
        .map((c) => Math.min(Number(c) - 1, Number(option)))
        .join('');
      for (let stage = 0; stage <= max; stage++) {
        const t = taskFor(id, i, route, stage);
        if (!t) continue;
        for (const pair of [t.prompt, t.instead, ...t.items, ...(t.echo ?? [])])
          if (pair?.[0]) count(pair[0], pair[1] || 'mark');
      }
    }
  }
  if (switches.size) {
    let routes = ['0'.repeat(s.turns.length)];
    for (const i of switches)
      routes = routes.flatMap((r) =>
        Array.from({ length: Number(choices[id][i]) }, (_, k) => r.slice(0, i) + k + r.slice(i + 1))
      );
    for (const route of routes.slice(1)) {
      seen.clear();
      const totals = { talk: 0, paper: 0, line: 0 };
      for (const i of s.turns.keys()) {
        const t = turnFor(s, i, route);
        totals[t.kind] += count(...t.text);
      }
      talk = Math.min(talk, totals.talk);
      read = Math.min(read, totals.paper);
      wrote = Math.min(wrote, totals.line);
    }
  }
  for (const [ar, tr, en] of s.words) {
    assert(tr);
    count(ar, en);
  }
  for (const [room, at, prev, decision, , options] of letters) {
    if (id !== room) continue;
    assert.equal(s.turns[at]?.kind, 'talk');
    assert.equal(Number(choices[prev][decision]), options.length);
    for (const pair of options) count(...pair);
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
const { accounts } = await import('../../../src/revamp/episodes/reports.js');
assert.equal(accounts.length, 8);
for (const [id, n, options, fallback] of accounts) {
  assert.equal(options.length, Number(choices[id][n]));
  for (const pair of [...options, fallback]) texts.push({ id, text: pair[0] });
}
const { mail } = await import('../../../src/revamp/episodes/lamp.js');
assert.deepEqual([...mail.keys()], ids);
const stitches = new Set();
for (const [id, note] of mail) {
  assert.equal(note.echoes.length, Number(choices[id][note.n]));
  assert.equal(note.options.length, 2);
  for (const [text, meaning] of [
    ...note.echoes,
    ...Object.values(note.variants).flat(),
    note.question,
    ...note.options.flatMap((a) => [a.offer, a.after]),
  ]) {
    assert(text && meaning);
    assert(!stitches.has(text), text);
    stitches.add(text);
    texts.push({ id, text });
  }
}
console.log({ lamp: stitches.size });
const all = [...new Map(texts.map((e) => [e.text, e])).values()];
assert.deepEqual(checkMechanical(all), []);
for (const [field, list] of Object.entries(checkHarakat(all))) assert.deepEqual(list, [], field);
const soft = checkVerses(all, readQuran()).unreferenced;
console.log({ caption, page, write, replies, soft });
