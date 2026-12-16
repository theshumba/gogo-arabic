import { athletes } from '../athletes.js';
import { plays } from './captains.js';
import { lanes } from '../court.js';
import { secondSeat } from './rules.js';

export const ribbons = [
  ['All-rounder', 'Use all four skills in one match.', (p) => p.skillSet === 15],
  ['Home and away', 'Stand in all three rings in one match.', (p) => p.lanesSeen === 7],
  ['Steady hand', 'Help light two beacons in one match.', (p) => p.captures >= 2],
  ['Signal reader', 'Read three calls in one match.', (p) => p.reads >= 3],
  ['Field runner', 'Finish a field event.', (p) => p.events > 0],
  ['Two halves', 'Earn your captain’s play twice in one match.', (p) => p.stars === 2],
  [
    'Club colours',
    'Finish first in a ranked match.',
    (p, g) => g.config.ranked && g.result.winner === p.team,
  ],
];
const recordKeys = [
  'games',
  'wins',
  'plays',
  'lights',
  'best',
  'events',
  'reads',
  'helps',
  'ribbons',
];
export const blankRecord = () => Object.fromEntries(recordKeys.map((k) => [k, 0]));
export function readBook(raw) {
  const clean = {};
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return clean;
  for (const { id } of athletes) {
    const row = raw[id];
    if (
      row &&
      recordKeys.every((k) => Number.isSafeInteger(row[k]) && row[k] >= 0) &&
      row.ribbons < 1 << ribbons.length &&
      row.wins <= row.games
    ) {
      clean[id] = Object.fromEntries(recordKeys.map((k) => [k, row[k]]));
    }
  }
  return clean;
}
export function resultsBook(league, g) {
  if (!g?.meet || !g.result || g.config.watching) return league;
  const book = { ...league.book };
  const seats = [0, secondSeat(g.config)].filter((index) => index >= 0);
  for (const index of seats) {
    const p = g.people[index];
    const row = book[p.id] ?? blankRecord();
    const earned = ribbons.reduce(
      (mask, [, , test], i) => (test(p, g) ? mask | (1 << i) : mask),
      0
    );
    book[p.id] = {
      games: row.games + 1,
      wins: row.wins + Number(g.result.winner === p.team),
      plays: row.plays + p.stars,
      lights: row.lights + p.captures,
      best: Math.max(row.best, p.captures),
      events: row.events + p.events,
      reads: row.reads + p.reads,
      helps: row.helps + p.assists,
      ribbons: row.ribbons | earned,
    };
  }
  return { ...league, book };
}
export const ribbonCount = (entry) =>
  ribbons.reduce((n, _, i) => n + Number(!!(entry?.ribbons & (1 << i))), 0);
export function feedback(g, p) {
  const title = plays[p.id];
  const facts = [];
  if (!p.calls) facts.push('Use your first skill for a sprint when the highlighted lane moves.');
  else if (p.skillSet !== 15) {
    const index = athletes[p.id].skills.findIndex((_, i) => !(p.skillSet & (1 << i)));
    const skill = athletes[p.id].skills[index];
    facts.push('Try ' + skill.name + ' in the next round. ' + skill.detail);
  }
  if (p.slot === 0 && !p.stars)
    facts.push('For ' + title.title + ', ' + title.hint.toLowerCase() + '.');
  if (!p.stops && p.bag.length < 2)
    facts.push('A market on the way to a tower can fund your second item.');
  if (g?.meet && p.signals === 0)
    facts.push('A blue diamond gives the same boost as reading a call.');
  if (g.meet && p.events === 0 && g.config.rules.events)
    facts.push('Take the first mark as soon as the whistle sounds, then follow the white posts.');
  if (p.lanesSeen && p.lanesSeen !== 7) {
    const missing = lanes.filter((l, i) => !(p.lanesSeen & (1 << i))).map((l) => l.name);
    facts.push('Try a shift into ' + missing.join(' or ') + ' after the next switch.');
  }
  const highlights = [];
  if (p.captures)
    highlights.push('Helped light ' + p.captures + ' beacon' + (p.captures === 1 ? '' : 's') + '.');
  if (p.events)
    highlights.push('Completed ' + p.events + ' field event' + (p.events === 1 ? '' : 's') + '.');
  if (p.stars)
    highlights.push(
      title.title + ' came through ' + (p.stars === 2 ? 'in both halves' : 'once') + '.'
    );
  if (p.reads) highlights.push('Read ' + p.reads + ' call' + (p.reads === 1 ? '' : 's') + '.');
  if (p.assists) highlights.push('Shared skills ' + p.assists + ' times.');
  if (!highlights.length)
    highlights.push('Moved ' + p.moves + ' steps and spent ' + p.time + ' beats on the rings.');
  return {
    highlights: highlights.slice(0, 3),
    next: facts[0] || 'Try this line-up in a new district and compare its opening surfaces.',
  };
}
