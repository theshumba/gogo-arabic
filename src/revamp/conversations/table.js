import { WORLDS, isReached } from '../atlas.js';
import { canonical, mix } from '../study/text.js';
import { validTopic } from './progress.js';
import talks from './words/talks.js';
import lecterns from './words/lecterns.js';
import bridge from './words/bridge.js';
import bridgeEnd from './words/bridgeEnd.js';
import ring from './words/ring.js';
import questions from './words/questions.js';
import council from './words/council.js';
import debates from './words/floor.js';
import finalCases from './words/lastWord.js';
import lessons from './words/lessons.js';
import lessonBook from './words/lessonBook.js';

export const rooms = {
  TAL: {
    name: 'Two speakers',
    help: 'Keep a note for someone who missed the talk. Come back to read the second speaker disagree.',
    stages: ['First speaker', 'Second speaker'],
  },
  MED: {
    name: 'Between two people',
    help: 'Take a note across the canal. Bring back a clearer one when the neighbours meet again.',
    stages: ['Cross the bridge', 'Bring back word'],
  },
  DEB: {
    name: 'Ring of cushions',
    help: 'Make the other side nod before you speak. On the next visit, exchange seats and defend their case.',
    stages: ['Your position', 'Change places'],
  },
  TEA: {
    name: 'Teach a lesson',
    help: 'Try the same lesson twice. Each pupil needs a different explanation.',
    stages: ['First lesson', 'Next lesson'],
  },
};
export const regions = ['OAS', 'LIB', 'MKT', 'FRM', 'CMP', 'MTN', 'CST', 'PAL', 'HOM'];
export const place = [
  'Oasis',
  'Library',
  'Marketplace',
  'Farmland',
  'Camp',
  'Mountain',
  'Coast',
  'Palace',
  'Home',
];
export const pupils = [
  [
    'Layla',
    'She can tell a tale from memory. Give her a quiet moment to find the words on the page.',
    0,
  ],
  [
    'Layla the fisher',
    'Her hands need a small job. She can read a whole page before she wants to say a word.',
    5,
  ],
  ['Sami', 'Eight years old. Expect another reason for every reason you give him.', 1],
  ['Yahya', 'Give him time alone with a line before inviting him to read.', 6],
  ['Noor', 'She finished the exercise yesterday. Find the case she hasn’t tried yet.', 7],
  ['Nuh', 'A quick yes can mean he wants you to go on. Ask him to show you once.', 3],
  ['The trader', 'Start with a familiar stall. Let the conversation wander away from prices.', 4],
  [
    'Afaf’s niece',
    'She will spot a mistake before you put the chalk down. Let her try her own example.',
    2,
  ],
].map(([name, note, style], i) => ({ name, note, style, id: 'PUPIL-' + (i + 1) }));
const pair = (ar, en) => ({ ar: ar.trim(), en: en.trim() });
export function parse(text) {
  return text
    .trim()
    .split(/\n\s*\n/)
    .map((block) => {
      const [h, a, b, c, d, ...extra] = block.split('\n');
      const [id, title, left, right, where] = h.split('|');
      const kind = id.slice(0, 3);
      const region = kind === 'DEB' ? 7 : regions.indexOf(where);
      if (!validTopic(id) || region < 0 || h.split('|').length !== 5)
        throw Error('Check heading ' + h);
      const sides = [a, b].map((row, i) => {
        const owner = i ? right : left;
        const pupil = kind === 'TEA' ? pupils[Number(owner) - 1] : null;
        if (kind === 'TEA' && !pupil) throw Error(id + ' unknown pupil');
        const talk = row.split('|'),
          detail = (i ? d : c).split('|');
        if (talk.length !== 6 || detail.length !== 7 || !['+', '-'].includes(detail[4][0]))
          throw Error(id + ' unexpected fields');
        return {
          name: pupil?.name || owner,
          pupil,
          voice: pair(talk[0], talk[1]),
          meaning: pair(talk[2], talk[3]),
          reply: pair(talk[4], talk[5]),
          clue: pair(detail[0], detail[1]),
          task: detail[2],
          ending: detail[3],
          supported: detail[4][0] === '+',
          test: pair(detail[4].slice(1), detail[5]),
          reason: detail[6],
        };
      });
      const more = extra.map((line) => {
        if (line[0] !== '+' || line.split('|').length !== 2)
          throw Error(id + ' malformed extra page');
        return pair(...line.slice(1).split('|'));
      });
      return { id, kind, title, sides, region, item: kind === 'DEB' ? where : 'Book', more };
    });
}
export const topics = [
  talks,
  lecterns,
  bridge,
  bridgeEnd,
  ring,
  questions,
  council,
  debates,
  finalCases,
  lessons,
  lessonBook,
]
  .flatMap(parse)
  .sort((a, b) => a.region - b.region || a.id.localeCompare(b.id));
export const byId = new Map(topics.map((t) => [t.id, t]));
export function canAttend(topic, opening, placeId, journal, book) {
  if (book?.seats?.[topic.id]) return true;
  const f = opening?.facts || {},
    w = WORLDS[topic.region];
  if (!f.errand) return false;
  if (!w) return !!(f.heardMumRoad && f.boundManuscript);
  if (!isReached(w, opening, placeId) && !f[w.master.fact] && !f.boundManuscript) return false;
  return topic.kind !== 'TEA' || journal?.records?.['PAL-1']?.step > 0;
}
export function selectedSide(topic, visit, first) {
  if (topic.kind !== 'DEB') return visit;
  if (visit === 0) return null;
  return 1 - (first & 1);
}
// Quoting the other side comes before answering in the Palace.
// A mediation begins with the sender, the reply comes from across the water.
export function floor(topic, side, visit) {
  const deb = topic.kind === 'DEB',
    tal = topic.kind === 'TAL';
  const source = deb ? 1 - side : side;
  const speaks = deb ? [visit, 1 - visit] : tal && visit ? [0, 1] : [visit];
  return {
    source,
    speaks,
    other: 1 - source,
    summary: topic.sides[source].meaning,
    proof: topic.sides[side].clue,
    answer: topic.sides[side].reply,
    voice: topic.sides[source].voice,
  };
}
export function bankFor(line, other, seed) {
  const wanted = line.ar.split(/\s+/);
  const words = wanted.concat(
    other.ar
      .split(/\s+/)
      .filter((w) => !wanted.includes(w))
      .slice(0, 2)
  );
  const deck = mix(
    words.map((word, id) => ({ word, id })),
    seed
  );
  if (wanted.every((w, i) => deck[i].word === w)) deck.push(deck.shift());
  return { wanted, deck };
}
export function evidenceWord(line, seed) {
  const words = line.ar.split(/\s+/);
  const i =
    mix(
      words.map((_, j) => j).filter((j) => canonical(words[j], false).length > 3),
      seed
    )[0] ?? 0;
  return { target: words[i], gap: words.map((w, k) => (k === i ? 'ـــ' : w)).join(' ') };
}
export function evidenceOptions(line, other, seed) {
  const { target, gap } = evidenceWord(line, seed);
  const variants = Array.from(
    new Set(
      other.ar
        .split(/\s+/)
        .concat(line.ar.split(/\s+/))
        .filter((w) => canonical(w, false) !== canonical(target, false))
    )
  );
  const choices = mix([target, ...mix(variants, seed).slice(0, 3)], seed + 'gap');
  return { target, gap, choices };
}
export function scriptWords(value) {
  return canonical(value, false)
    .split(' ')
    .filter((w) => /^[ء-غف-ي]+$/u.test(w));
}
export function reflect(text, side) {
  const words = new Set(scriptWords(text));
  const echoed = scriptWords(side.voice.ar + ' ' + side.clue.ar).filter(
    (w) => w.length >= 3 && words.has(w)
  );
  return {
    enough: words.size >= 3,
    echoed: [...new Set(echoed)],
    same: canonical(text, false) === canonical(side.reply.ar, false),
  };
}
export const mark = (side, typed, hint) => side + 2 * Number(typed) + 4 * Number(hint);
export const stage = (topic, visit) => rooms[topic.kind].stages[visit];
export const seatCount = (book, t) => book.seats[t.id]?.length || 0;
