// The route floor uses only Mum's shared narrative on one uninterrupted pass.
// Ignore replies, choices, activities, translated text and writing exercises.
import { tests } from '../../../src/revamp/mumsRoad/pieces.js';
import { cover, picks } from '../../../src/revamp/mumsRoad/page.js';
import { invitation } from '../../../src/revamp/mumsRoad/invitation.js';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { stories } from '../../../src/revamp/mumsRoad/stories.js';
import { wordsAt } from '../../../src/revamp/mumsRoad/witness.js';
import { accounts } from '../../../src/revamp/mumsRoad/accounts/index.js';
import { ids, occasions } from '../../../src/revamp/mumsRoad/archive.js';
import { destinations, where } from '../../../src/revamp/mumsRoad/road.js';
import { plainWords } from '../../../src/revamp/mumsRoad/script.js';
import { checkHarakat, checkMechanical, checkVerses, readQuran } from '../check-arabic.mjs';
import { eveningSlips } from '../../../src/revamp/writers/memorySlips.js';

import { trail } from '../../../src/revamp/mumsRoad/trail.js';
import { games } from '../../../src/revamp/mumsRoad/games.js';
for (const id of Object.keys(games)) assert(ids.includes(id), id);
const input = process.argv[2];
assert(input, 'Pass the private 11-List-1-story.tsv path');
const rows = readFileSync(input, 'utf8')
  .split(/\r?\n/u)
  .filter((line) => line.startsWith('MUM-'))
  .map((line) => line.split('\t'));
const source = new Map(rows.map(([id, world]) => [id, world]));
assert.equal(source.size, 48);
assert.deepEqual(
  stories.map((x) => x.id),
  ids
);
const texts = [],
  dialogues = new Set(),
  paragraphs = new Set();
let narrative = 0,
  writing = 0,
  minRead = Infinity,
  minWrite = Infinity;
function count(text) {
  return plainWords(text).filter((w) => /\p{Script=Arabic}/u.test(w)).length;
}
function add(id, ar, en) {
  assert(count(ar) > 0 && en?.trim() && !/\p{Script=Arabic}/u.test(en), id);
  texts.push({ id, text: ar });
}
assert.equal(picks.length, 48);
for (const row of [cover.title, cover.opening, cover.mark, cover.finish, ...cover.captions])
  add('MUM-PAL-page', ...row);
for (const q of picks) {
  const story = stories.find((w) => w.id === q.id);
  assert(story.body[q.at][1].includes(q.pair[0]));
  add(q.id, ...q.pair);
}
for (const s of stories) {
  const { id } = s;
  assert.equal(source.get(id), destinations[where(id)], id);
  assert(
    eveningSlips.find((slip) => slip.id === id),
    id
  );
  assert(s.title && s.lead && s.words.length >= 4, id);
  for (const [ar, say, en] of s.words) {
    assert(say, id);
    add(id, ar, en);
  }
  const find = trail[id];
  if (find) {
    assert.equal(find.length, 3);
    assert.equal(new Set(find.map(([n]) => n)).size, 3);
    for (const [n, ar, say, en, cue] of find) {
      assert(say && cue && plainWords(s.body[n - 1][1]).includes(plainWords(ar)[0]), id + ' ' + ar);
      add(id, ar, en);
    }
  }
  const game = games[id];
  if (game) {
    add(id, ...game.ending);
    if (game.kind === 'twoSides') {
      for (const row of [...game.sides, ...game.rounds.flat()]) add(id, ...row);
      assert(game.sides.length === 3 && game.rounds.every((r) => r.length === 5), id);
    } else if (game.kind === 'folds') {
      for (const row of game.sides) add(id, ...row);
      for (const [cue, i, hint, reply] of game.rounds) {
        add(id, ...cue);
        add(id, ...reply);
        assert(game.sides[i] && hint, id);
      }
    } else if (game.kind === 'books') {
      for (const row of game.scale) add(id, ...row);
      for (const [cue, n, count, reply] of game.rounds) {
        add(id, ...cue);
        add(id, ...reply);
        assert(Number.isInteger(count / 2 - n) && count / 2 > n && count / 2 - n <= 6, id);
      }
    } else if (game.kind === 'shore') {
      for (const row of [...game.places, ...game.listen, ...game.marks, ...game.voices])
        add(id, ...row);
      for (const [cue, goal, hint] of game.rounds) {
        add(id, ...cue);
        assert(game.listen[goal] && game.places[goal] && hint, id);
      }
      assert(new Set(game.rounds.map((r) => r[1])).size === 6 && game.voices.length === 3, id);
    } else if (game.kind === 'opposite') {
      for (const [cue, words, goal, reasons, why, hint, reply] of game.rounds) {
        for (const row of [cue, ...words, ...reasons, reply]) add(id, ...row);
        assert(
          cue.every((s) => s.includes('…')) && goal > 0 && words[goal] && reasons[why] && hint,
          id
        );
      }
    } else if (game.kind === 'shelter') {
      for (const row of [...game.marks, ...game.search]) add(id, ...row);
      for (const [cue, start, goal, hint, reply, where] of game.rounds) {
        add(id, ...cue);
        add(id, ...reply);
        assert(
          start.length === 3 &&
            goal.length === 3 &&
            hint &&
            [...start, ...goal].every((n) => Number.isInteger(n) && n >= 0 && n < 12),
          id
        );
        if (where != null) assert(game.search[where] && goal[0] === start[0] + 1, id);
      }
    } else if (game.kind === 'timing') {
      for (const row of game.moves) add(id, ...row);
      for (const [cue, lines, target, hints, reply] of game.rounds) {
        add(id, ...cue);
        add(id, ...reply);
        for (const row of lines) add(id, ...row);
        assert(
          lines.length === game.moves.length &&
            lines[target] &&
            hints.every((s, i) => i === target || s),
          id
        );
      }
    } else if (game.kind === 'soup') {
      for (const row of [...game.ingredients, ...game.sizes]) add(id, ...row);
      for (const [cue, goal, amount, wrong, how, reply] of game.rounds) {
        add(id, ...cue);
        add(id, ...reply);
        assert(
          game.ingredients[goal] &&
            game.sizes[goal] &&
            Number.isInteger(amount) &&
            amount > 0 &&
            amount <= 6 &&
            wrong &&
            how,
          id
        );
      }
    } else if (game.kind === 'signs') {
      for (const row of [...game.options.flat(), ...game.nails, ...game.arrows]) add(id, ...row);
      for (const [cue, target, clue, aim, reply] of game.rounds) {
        add(id, ...cue);
        add(id, ...reply);
        assert(game.options[target].length === 3 && game.arrows[target] && clue && aim, id);
      }
    } else if (game.kind === 'trace') {
      for (const row of game.models) add(id, ...row);
      for (const [cue, word, choices, answer, hint] of game.rounds) {
        add(id, ...cue);
        for (const row of choices) add(id, ...row);
        assert(game.models[word] && choices[answer] && hint);
      }
    } else if (game.kind === 'loom') {
      for (const row of [...game.yarns, ...game.motifs]) add(id, ...row);
      assert.equal(game.rounds.length, 6);
      for (const [cue, [y, m], hints] of game.rounds) {
        assert(game.yarns[y] && game.motifs[m] && hints.length === 2);
        add(id, ...cue);
      }
    } else if (game.kind === 'bearing') {
      for (const row of [...game.sides, ...game.choices, ...game.turns]) add(id, ...row);
      for (const [cue, start, end, arm, face, hand] of game.rounds) {
        assert(game.sides[start] && game.sides[end] && game.choices[arm] && face && hand);
        add(id, ...cue);
      }
    } else if (game.kind === 'dates') {
      for (const row of game.choices) add(id, ...row);
      assert.equal(game.rounds.filter(([, answer]) => answer === 0).length, 3);
      assert.equal(game.rounds.at(-1)[1], 0);
      for (const [cue, answer, hint, why] of game.rounds) {
        assert(game.choices[answer] && hint);
        add(id, ...cue);
        add(id, ...why);
      }
    } else if (game.kind === 'rocks') {
      for (const row of [...game.voices, game.silence]) add(id, ...row);
      for (const [cue, phrases, echoes, target, hint] of game.rounds) {
        add(id, ...cue);
        assert(hint && [-1, 0, 1].includes(target));
        for (const row of [...phrases, ...echoes]) add(id, ...row);
        for (const [i, [phrase]] of phrases.entries()) {
          assert.equal(plainWords(phrase).at(-1), plainWords(echoes[i][0])[0]);
        }
      }
    } else if (game.kind === 'count') {
      let last = 0;
      for (const [cue, from, to, hint, reply] of game.rounds) {
        add(id, ...cue);
        add(id, ...reply);
        assert(from === last && to >= 0 && to <= 30 && Number.isInteger(to) && hint);
        last = to;
      }
    } else if (game.kind === 'calls') {
      for (const row of [...game.villages, ...game.names, ...game.sacks]) add(id, ...row);
      for (const [cue, [v, n, s], hints, replies] of game.rounds) {
        add(id, ...cue);
        assert(game.villages[v] && game.names[n] && game.sacks[s]);
        assert(hints.length === 3 && replies.length === 3);
        for (const row of replies) add(id, ...row);
      }
    } else if (game.kind === 'thread') {
      for (const r of [...game.directions, ...Object.values(game.names)]) add(id, ...r);
      for (const [cue, path, hint] of game.rounds) {
        add(id, ...cue);
        assert(hint && game.names[path[0]] && game.names[path.at(-1)]);
        assert(new Set(path).size === path.length);
        for (let i = 1; i < path.length; i++) {
          const p = path[i - 1],
            q = path[i];
          assert(
            q >= 0 &&
              q < 35 &&
              (Math.abs(p - q) === 7 ||
                (Math.floor(p / 7) === Math.floor(q / 7) && Math.abs(p - q) === 1))
          );
        }
      }
    } else if (game.kind === 'scales') {
      for (const r of [...game.loads, ...game.sides, ...game.response]) add(id, ...r);
      for (const [cue, left, right, n, hint] of game.rounds) {
        add(id, ...cue);
        assert(game.loads[left] && game.loads[right] && left !== right && hint);
        assert(n >= 0 && n <= 4);
      }
    } else if (game.kind === 'repair') {
      for (const r of [...game.switches, ...game.options.filter(Boolean), ...(game.proof || [])])
        add(id, ...r);
      for (const [cue, target, hint, proof] of game.puzzles) {
        add(id, ...cue);
        assert(game.options[target] && hint);
        if (game.proof) assert(game.proof[proof]);
      }
    } else if (game.kind === 'relay') {
      for (const r of [...game.hands, ...game.routes]) add(id, ...r);
      for (const [cue, h, r, a, b, ar, en] of game.rounds) {
        add(id, ...cue);
        add(id, ar, en);
        assert(game.hands[h] && game.routes[r] && a && b);
      }
    } else if (game.kind === 'tally') {
      for (const r of [...game.heads, ...game.less, ...game.more]) add(id, ...r);
      for (const [cue, from, to] of game.pieces) {
        add(id, ...cue);
        assert([...from, ...to].every((n) => Number.isInteger(n) && n >= 0 && n <= 12));
      }
    } else {
      for (const p of game.pieces ?? []) {
        if (game.kind === 'arrange') for (const r of p) add(id, ...r);
        else add(id, ...p);
      }
      for (const [cue, sequence] of game.rounds ?? []) {
        add(id, ...cue);
        for (const index of sequence) assert(game.pieces[index]);
      }
    }
  }
  assert.equal(s.body.length, 12, id);
  let read = 0,
    copy = 0;
  for (const [i, [title, ar, en, a, b, slip]] of s.body.entries()) {
    assert(title, id);
    const ref = id + '/' + (i + 1);
    add(ref, ar, en);
    // A repeated full sentence is excluded even if punctuation differs.
    for (const sentence of ar.split(/[.؟!]+/u).filter((t) => t.trim())) {
      const line = plainWords(sentence).join(' ');
      if (!paragraphs.has(line)) read += count(sentence);
      paragraphs.add(line);
    }
    assert.notEqual(a[0], b[0], ref);
    assert.notEqual(a[2], b[2], ref);
    for (const [question, gloss, answer, meaning] of [a, b]) {
      add(ref, question, gloss);
      add(ref, answer, meaning);
      const turn = question + ' ' + answer;
      assert(!dialogues.has(turn), 'Duplicate conversation ' + ref);
      dialogues.add(turn);
    }
    if (i % 2) {
      add(ref, ...slip);
      copy += count(slip[0]);
    } else assert(!slip, ref);
  }
  add(id, ...s.aim.slice(2));
  assert(s.board.length >= 3, id);
  assert.equal(new Set(s.board.map((b) => b[2])).size, s.board.length);
  for (const [clue, meaning, choice, help, hint] of s.board) {
    add(id, clue, meaning);
    add(id, choice, help);
    assert(hint, id);
  }
  console.log(id, 'read', read, 'copy', copy);
  assert(read >= 630 && copy >= 42, id);
  minRead = Math.min(minRead, read);
  minWrite = Math.min(minWrite, copy);
  narrative += read;
  writing += copy;
}
for (const row of [...invitation.parts.flat(), invitation.wait]) add('MUM-CST-4', ...row);
// Compare these separately from the common route above. Count only new
// testimony and the four Arabic statements written by the player.
const subjects = readFileSync(input, 'utf8')
  .split(/\r?\n/u)
  .filter((s) => s.startsWith('WIT-'))
  .map((line) => line.split('\t'));
assert.equal(subjects.length, 24);
assert.deepEqual(
  accounts.map((w) => w.id),
  Object.keys(occasions)
);
let statements = 0,
  handwritten = 0;
const notes = new Set();
assert.equal(Object.keys(tests).length, accounts.length);
for (const [id, t] of Object.entries(tests)) {
  assert(
    accounts.some((w) => w.id === id),
    id
  );
  add(id, ...t.end);
  if (t.inside) add(id, ...t.inside);
  for (const entry of [...(t.answers || []), ...(t.rows || [])]) add(id, ...entry);
  if (t.kind === 'workshop') {
    const { game } = t;
    for (const pair of [
      ...(game.hands || []),
      ...(game.routes || []),
      ...(game.sides || []),
      ...(game.marks || []),
      ...(game.moves || []),
    ])
      add(id, ...pair);
    for (const [cue, ...args] of game.rounds) {
      add(id, ...cue);
      if (game.kind === 'twoSides') {
        assert(args.length === 4);
        for (const p of args) add(id, ...p);
      } else if (game.kind === 'folds') {
        assert(game.sides[args[0]] && args[1]);
        add(id, ...args.at(-1));
      } else if (game.kind === 'relay') add(id, ...args.slice(-2));
      else if (game.kind === 'count') add(id, ...args.at(-1));
      else if (game.kind === 'rocks') {
        const [orders, echoes, goal, hint] = args;
        assert([-1, 0, 1].includes(goal) && hint);
        for (const p of [...orders, ...echoes]) add(id, ...p);
      } else if (game.kind === 'shelter') {
        const [start, end, hint, answer] = args;
        assert(
          [start, end].every(
            (seq) => seq.length === 3 && seq.every((n) => Number.isInteger(n) && n >= 0 && n <= 11)
          ) && hint
        );
        add(id, ...answer);
      } else if (game.kind === 'timing') {
        const [lines, i, hints, answer] = args;
        for (const p of lines) add(id, ...p);
        assert(lines.length === 3 && lines[i] && hints.every((text, k) => k === i || text));
        add(id, ...answer);
      } else if (game.kind === 'bearing') {
        const [start, end, loaf, face, hand] = args;
        assert(game.sides[start] && game.sides[end] && game.choices[loaf] && face && hand);
      } else if (game.kind === 'thread') {
        const [path] = args;
        assert(
          game.names[path[0]] && game.names[path.at(-1)] && new Set(path).size === path.length
        );
        for (let i = 1; i < path.length; i++) {
          const d = Math.abs(path[i] - path[i - 1]);
          assert(
            path[i] >= 0 &&
              path[i] < 35 &&
              (d === 7 || (d === 1 && Math.floor(path[i] / 7) === Math.floor(path[i - 1] / 7)))
          );
        }
      }
    }
  }
}
for (const w of accounts) {
  const { id, body } = w;
  const source = subjects.find(([code]) => id === code);
  assert(source, id);
  assert.equal(source[1], destinations[where(occasions[id])]);
  assert.equal(source[2], w.title);
  assert.equal(body.length, 4);
  let sum = 0,
    copy = 0;
  for (const [ar, tr, en] of w.words) {
    assert(tr);
    add(id, ar, en);
  }
  for (const [k, [who, ar, en, q1, q2, ask, note, wrong, heading]] of body.entries()) {
    assert(who && heading);
    add(id, ar, en);
    for (const phrase of ar.split(/[.؟!]+/u).filter((t) => t.trim())) {
      const key = plainWords(phrase).join(' ');
      if (!paragraphs.has(key)) sum += count(phrase);
      paragraphs.add(key);
    }
    for (const [q, meaning, answer, reply] of [q1, q2, ask]) {
      add(id, q, meaning);
      add(id, answer, reply);
      const turn = q + ' ' + answer;
      assert(!dialogues.has(turn), 'Duplicate exchange in ' + id);
      dialogues.add(turn);
    }
    assert(ar.includes(ask[2]));
    const [a, b] = wordsAt(w, k);
    assert(a >= 0 && b > a, id + ' ' + k + ' ' + ask[2]);
    add(id, ...note);
    add(id, ...wrong);
    assert(wrong[2]);
    assert(!notes.has(note[0]), id);
    notes.add(note[0]);
    copy += count(note[0]);
  }
  console.log(id, 'read', sum, 'copy', copy);
  assert(sum >= 270 && copy >= 28, id);
  statements += sum;
  handwritten += copy;
}
console.log({ witnesses: accounts.length, statements, handwritten });
assert.deepEqual(checkMechanical(texts), []);
for (const [field, findings] of Object.entries(checkHarakat(texts)))
  assert.deepEqual(findings, [], field);
const soft = checkVerses(texts, readQuran());
if (soft.unreferenced.length) console.log('Review individually', soft.unreferenced);
console.log({
  evenings: ids.length,
  narrative,
  writing,
  minRead,
  minWrite,
  repliesPerSitting: 12,
  draftRows: texts.length,
  soft: soft.unreferenced.length,
});
