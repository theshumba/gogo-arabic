// A compact private history for twenty-four invitations. A first reading, the
// terms a player picks and the result of the race are deliberately separate.
import { letters, slips, terms, supper } from './letters.js';
import { athletes, sideCount, legal, autofill } from '../athletes.js';
import { standardise, validRules } from '../circuit/rules.js';
import { rivalTeam } from '../grounds/league.js';
import { gameLength } from '../court.js';
const number = (n, cap) => Number.isSafeInteger(n) && n >= 0 && n <= cap;
const index = (n) => number(n, slips.length - 1);
const allowed = (i, choice) => index(i) && number(choice, terms[slips[i].rule].length - 1);
const pending = () => ({ read: null, guess: null, choice: null, last: null, best: null });
export const nextSlip = (bag = {}) => slips.find((s) => !bag[s.index]?.last)?.index ?? slips.length;
export const available = (bag, i) => index(i) && i <= nextSlip(bag);
export const segment = (i) => Math.floor(i / 3);
const result = ({ gold, blue }) => (gold > blue ? 3 : gold === blue ? 1 : 0);

function restore(match, i) {
  if (
    !match ||
    !number(match.gold, 10000) ||
    !number(match.blue, 10000) ||
    !number(match.rival, 5) ||
    !number(match.signal, 8) ||
    !number(match.captain, athletes.length - 1) ||
    !number(match.visitor, athletes.length - 1) ||
    match.visitor === match.captain ||
    !number(match.level, 2) ||
    !allowed(i, match.agreement)
  )
    return null;
  const { gold, blue, rival, signal, captain, visitor, level, agreement } = match;
  return { gold, blue, rival, signal, captain, visitor, level, agreement };
}
export function restoreCloth(raw) {
  const bag = {};
  for (const { index: i, target } of slips) {
    const saved = raw?.[i];
    if (!saved) break;
    const read =
      saved.read === false ? false : saved.read === true && saved.guess === target ? true : null;
    const guess = read !== null && allowed(i, saved.guess) ? saved.guess : null;
    const choice = guess !== null && allowed(i, saved.choice) ? saved.choice : null;
    const last = choice !== null ? restore(saved.last, i) : null;
    const previous = last ? restore(saved.best, i) : null;
    const best = previous && result(previous) >= result(last) ? previous : last;
    if (read !== null) bag[i] = { read, guess, choice, last, best };
    if (!last) break;
  }
  return bag;
}
export function letterAction(l, i, answer) {
  if (l.active || !available(l.sash, i)) return l;
  const old = l.sash?.[i] || pending();
  let next = { ...old };
  if (answer === 'help') {
    if (old.read !== null) return l;
    next.read = false;
  } else {
    if (!allowed(i, answer)) return l;
    if (old.guess === null) {
      next.guess = answer;
      next.read = old.read === null && answer === slips[i].target;
      // The visiting side can agree to different terms after hearing the explanation.
      next.choice = slips[i].target;
    } else next.choice = answer;
  }
  return { ...l, sash: { ...l.sash, [i]: next } };
}
export const tally = (bag = {}, start = 0, len = slips.length) => {
  const rows = slips
    .slice(start, start + len)
    .map((s) => bag[s.index])
    .filter((q) => q?.last);
  const points = rows.reduce((n, f) => n + result(f.best), 0);
  const read = rows.filter((f) => f.read).length;
  return { played: rows.length, complete: rows.length === len, points, read };
};
export function hooks(bag) {
  const cloth = [],
    won = [],
    cups = [];
  for (let i = 0; i < 8; i++) {
    const row = tally(bag, i * 3, 3);
    if (!row.complete) break;
    cloth.push(i);
    if (row.points >= 5) won.push(i);
    if (i % 2 && tally(bag, (i - 1) * 3, 6).points >= 10) cups.push(Math.floor(i / 2));
  }
  return { cloth, won, cups };
}
// For a new visit, use the last relevant thing the gold captain actually did.
// A third match can be a reply to a tactic first seen in a six-runner race.
export const reactions = [
  ['a long stay at North', 5],
  ['your hold on Crossing', 1],
  ['a long stay at South', 0],
  ['two field events you finished', 3],
  ['how often you restocked', 4],
  ['three signs read by your captain', 2],
  ['a visit to every tower', 2],
  ['the help you gave your teammates', 3],
  ['an open pitch', 5],
];
export function tendency(p) {
  if (p.reads >= 3) return 5;
  if (p.events >= 2) return 3;
  if (p.stops >= 4) return 4;
  if (p.assists >= 5) return 7;
  if (p.ringTime.every(Boolean)) return 6;
  const peak = Math.max(...p.ringTime);
  return peak ? p.ringTime.indexOf(peak) : 8;
}
export function coachFor(bag, i) {
  const row = letters[segment(i)],
    start = 3 * row.stop;
  // A rematch responds to that fixture. A new host sends a scout to the last
  // invitation. No inaccessible future choice can rewrite the last result.
  const last = bag?.[i]?.last || bag?.[i - 1]?.last;
  if (!last) return { style: row.style, reason: 'Their usual opening.', response: -1 };
  const [saw, reply] = reactions[last.signal];
  const home = i === start && !bag?.[i]?.last;
  const style = reply;
  const response = last.signal < 3 ? last.signal : [5, 6].includes(last.signal) ? 4 : -1;
  return {
    style,
    response,
    reason:
      (home ? 'A scout saw ' : 'They remember ') +
      saw +
      '. ' +
      (style === row.style ? 'They keep their usual opening.' : 'They change the opening.'),
  };
}
export function lineup(l, i) {
  if (!available(l.sash, i)) return null;
  const { course, format, rule, target } = slips[i];
  const { speaker, club, season } = letters[segment(i)];
  const d = l.draft,
    count = sideCount(format),
    seed = 193 + 71 * i;
  const home = autofill(
    format,
    d.picks.slice(0, Math.min(count, sideCount(d.format))),
    d.bans,
    seed
  ).slice(0, count);
  const excluded = [...home, ...d.bans];
  // The person who writes the invitation can deputise or run for gold. A
  // banned runner never returns to the pitch under a different shirt.
  const captain = excluded.includes(speaker) ? [] : [speaker];
  const visitors = rivalTeam(Math.floor(speaker / 8), season, format === 'open' ? 5 : count, [
    ...excluded,
    ...captain,
  ]);
  const picks = [...home, ...captain, ...visitors].slice(0, format === 'large' ? 10 : 6);
  const agreement = l.sash?.[i]?.choice ?? target;
  const answer = coachFor(l.sash, i);
  return standardise({
    format,
    course,
    seed,
    season,
    picks,
    bans: [...d.bans],
    leader: home[0],
    grounds: 1,
    ranked: false,
    watching: false,
    badge: d.badge,
    tactic: d.tactic,
    calm: d.calm,
    difficulty: d.difficulty,
    pennant: i,
    agreement,
    rival: answer.style,
    response: answer.response,
    opponent: club,
    rules: { [rule]: agreement },
  });
}
export function tagged(c) {
  if (!c || !index(c.pennant)) return false;
  const s = slips[c.pennant];
  return (
    c.grounds === 1 &&
    c.circuit === 2 &&
    c.format === s.format &&
    c.course === s.course &&
    c.season === letters[segment(c.pennant)].season &&
    c.rules?.second === 0 &&
    !c.watching &&
    !c.ranked &&
    c.away == null &&
    allowed(c.pennant, c.agreement) &&
    c.rules[s.rule] === c.agreement &&
    number(c.rival, 5) &&
    [-1, 0, 1, 2, 4].includes(c.response)
  );
}
export function startSash(league, i) {
  if (league.active || !allowed(i, league.sash?.[i]?.choice)) return league;
  const config = lineup(league, i);
  if (!tagged(config) || !legal(config) || !validRules(config)) return league;
  return { ...league, active: { orders: {}, config, tick: 0 } };
}
export function recordSash(l, g) {
  const c = g?.config;
  if (!tagged(c) || g.tick !== gameLength || !g.result) return l;
  const i = c.pennant,
    old = l.sash?.[i];
  if (!available(l.sash, i) || old?.choice !== c.agreement) return l;
  const last = restore(
    {
      gold: g.score[0],
      blue: g.score[1],
      signal: tendency(g.people[0]),
      visitor: c.picks[sideCount(c.format)],
      captain: c.picks[0],
      rival: c.rival,
      level: c.difficulty,
      agreement: c.agreement,
    },
    i
  );
  if (!last) return l;
  const best = old.best && result(old.best) > result(last) ? old.best : last;
  return { ...l, sash: { ...l.sash, [i]: { ...old, last, best } } };
}
export function setTable(saved, bag) {
  if (!saved || nextSlip(bag) !== slips.length || !number(saved.shared, supper.length))
    return { shared: 0, helped: false };
  return { shared: saved.shared, helped: saved.helped === true };
}
export function share(l, action) {
  const f = setTable(l.supper, l.sash);
  if (l.active || nextSlip(l.sash) !== slips.length || f.shared >= supper.length) return l;
  if (action === 'help') return { ...l, supper: { ...f, helped: true } };
  if (!number(action, 5) || supper.slice(0, f.shared).some(([n]) => n === action)) return l;
  if (supper[f.shared][0] !== action) return { ...l, supper: { ...f, helped: true } };
  return { ...l, supper: { ...f, shared: f.shared + 1 } };
}
