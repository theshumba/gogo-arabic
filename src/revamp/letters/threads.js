import kha from './mail/kha.js';
import sam from './mail/sam.js';
import hud from './mail/hud.js';
import maz from './mail/maz.js';
import san from './mail/san.js';
import rid from './mail/rid.js';
import akr from './mail/akr.js';
import sih from './mail/sih.js';
import lat from './mail/lat.js';
import lub from './mail/lub.js';
import zak from './mail/zak.js';
import sak from './mail/sak.js';

const mail = { kha, sam, hud, maz, san, rid, akr, sih, lat, lub, zak, sak };
const addresses = [
  ['kha', 'Khadija', 'Oasis', 0],
  ['sam', 'Sami', 'Oasis', 0],
  ['hud', 'Huda', 'Library', 1],
  ['maz', 'Mazin', 'Library', 1],
  ['san', 'Sanaa', 'Marketplace', 2],
  ['rid', 'Rida', 'Marketplace', 2],
  ['akr', 'Akram', 'Farmland', 3],
  ['sih', 'Siham', 'Camp', 4],
  ['lat', 'Latifa', 'Mountain', 5],
  ['lub', 'Lubaba', 'Coast', 6],
  ['zak', 'Zaki', 'Coast', 6],
  ['sak', 'Sakina', 'Palace', 7],
];

// One manuscript in RETURN order per writer. The two versions of each
// incoming letter diverge with the last reply and share two fresh answers.
const pair = (ar, en) => ({ ar, en });
function parse(code, raw = '') {
  if (!raw.trim()) return [];
  return raw
    .trim()
    .split(/\n\s*\n/)
    .map((block, n) => {
      const id = 'LET-' + code.toUpperCase() + '-' + String(n + 1).padStart(2, '0');
      const [heading, ...notes] = block.split('\n').map((s) => s.trim());
      const [title, target, question, reason] = heading.split('|');
      const turns = notes.slice(0, 4).map((text) => {
        const [ar, en, a, b, c, d] = text.split('|');
        const lines = ar.split('~').map((s, i) => pair(s, en.split('~')[i]));
        return { lines, options: [pair(a, b), pair(c, d)] };
      });
      const [a, b, c, d] = notes[4].split('|');
      return {
        id,
        title,
        target,
        question,
        reason,
        turns,
        ending: [pair(a, b), pair(c, d)],
        bonus: notes.slice(5).map((text) => pair(...text.slice(1).split('|'))),
      };
    });
}
export const writers = addresses.map(([code, name, place, region], i) => ({
  code,
  name,
  place,
  region,
  i,
  stories: parse(code, mail[code]),
}));
export const available = (mail, book) =>
  writers.filter(
    (w) =>
      w.stories.length &&
      (mail.some((c) => Math.floor(c.index / 6) === w.region) ||
        w.stories.some((t) => book.threads[t.id]))
  );
export function nextStory(writer, book) {
  const open = writer.stories.filter((t) => book.threads[t.id]?.length !== 4);
  return (
    open.find((t) => t.id === book.last) ||
    open.find((t) => book.threads[t.id]) ||
    open[0] ||
    writer.stories[0]
  );
}
export function incoming(story, trail, k = trail.length) {
  const pick = trail[k - 1] ?? 0;
  return k === 4 ? story.ending[pick] : story.turns[k].lines[pick];
}
function seed(s) {
  let hash = 2166136261;
  for (const c of s) hash = Math.imul(hash ^ c.codePointAt(0), 16777619);
  return hash >>> 0;
}
export function meanings(story, trail) {
  const k = trail.length;
  const correct = incoming(story, trail).en;
  const near = k ? story.turns[k].lines[1 - trail[k - 1]].en : story.turns[1].lines[0].en;
  const order = seed(story.id + '|' + trail.join(''));
  return (order >>> 13) % 2 ? [near, correct] : [correct, near];
}
export function spell(ar) {
  return ar
    .normalize('NFKD')
    .replace(/\u0640|[\u064b-\u0652]|\u0670/gu, '')
    .normalize('NFC')
    .replace(/[\p{P}\p{Cf}]/gu, ' ')
    .replace(/\s+/gu, ' ')
    .trim();
}
export function tiles(options, pick) {
  const wanted = options[pick].ar.split(' ');
  const extras = options[1 - pick].ar
    .split(' ')
    .filter((w) => !wanted.some((v) => spell(v) === spell(w)));
  const items = wanted.concat(extras.slice(0, Math.min(3, wanted.length)));
  const bank = items
    .map((word, i) => ({ word, i, key: seed(word + '|' + i) }))
    .sort((a, b) => a.key - b.key);
  if (bank.slice(0, wanted.length).every(({ word }, i) => word === wanted[i]))
    bank.unshift(bank.pop());
  return bank;
}

// Sakina's postscript looks back at the return to the Palace.
export const enclosureVisible = (story, i, bound) =>
  story.id !== 'LET-SAK-15' || i === 0 || !!bound;
