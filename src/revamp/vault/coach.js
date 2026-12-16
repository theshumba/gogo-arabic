// Instrument practice never spends workshop currency or marks a repair.
// A saved lesson can start from the exact reading that caused a failed run.
import { commissions } from './commissions.js';
import { systems, prepare, equal, solve, transform } from './mechanisms.js';
import { law, shape, physical, solution, system } from './fieldRules.js';
import { mix } from '../expedition/routes.js';

const nat = (v) => Number.isSafeInteger(v) && v >= 0;
const topic = () => ({
  credit: 0,
  samples: 0,
  clean: 0,
  field: 0,
  missed: 0,
  streak: 0,
  last: null,
});
export const gradeName = ['Apprentice', 'Setter', 'Mechanic', 'Specialist'];
export const topicOf = (d, id) => d.school?.topics?.[id] ?? topic();
export const grade = (q) => Number(q.credit >= 2) + Number(q.credit >= 6) + Number(q.credit >= 12);
export const training = (q) => Math.max(0, grade(q) - 1);
export const blankSchool = () => ({ topics: {}, focus: 0, bench: null });
function validState(id, dial) {
  return (
    Array.isArray(dial) &&
    dial.length === systems[id].base.length &&
    dial.every(nat) &&
    !!solve(id, systems[id].base, dial)
  );
}
function validPair(v) {
  if (!v || !nat(v.machine) || !commissions[v.machine] || !nat(v.links)) return false;
  const id = v.machine % 10;
  return validState(id, v.start) && validState(id, v.target) && !equal(v.start, v.target);
}
export function readSchool(raw) {
  const school = blankSchool();
  if (nat(raw?.focus) && systems[raw.focus]) school.focus = raw.focus;
  for (let id = 0; id < systems.length; id++) {
    const q = raw?.topics?.[id];
    if (
      !q ||
      ![q.credit, q.samples, q.clean, q.field, q.missed, q.streak].every(nat) ||
      q.credit > 12
    )
      continue;
    const { credit, samples, clean, field, missed, streak, last } = q;
    school.topics[id] = {
      credit,
      samples,
      clean,
      field,
      missed,
      streak,
      last: validPair(last) && last.machine % 10 === id ? last : null,
    };
  }
  const r = raw?.bench;
  if (
    validPair(r) &&
    typeof r.hints === 'boolean' &&
    nat(r.undo) &&
    typeof r.record === 'string' &&
    r.record.length <= 256 &&
    /^[TP]*$/.test(r.record) &&
    r.machine % 10 === school.focus
  )
    school.bench = r;
  return school;
}
export function report(d, r) {
  const id = shape(r),
    school = d.school ?? blankSchool(),
    q = topicOf(d, id);
  const success = r.done === 'Restored';
  const clean = success && !r.spills && !r.hints && !r.inefficient;
  const retry = equal(r.dial, r.target)
    ? null
    : { machine: r.config.machine, start: r.dial, target: r.target, links: r.links };
  const updated = {
    ...q,
    credit: Math.min(12, q.credit + Number(success) + Number(clean)),
    field: q.field + Number(success),
    missed: q.missed + Number(!success),
    streak: clean ? q.streak + 1 : 0,
    last: success ? null : retry,
  };
  return { ...d, school: { ...school, topics: { ...school.topics, [id]: updated } } };
}
const order = [0, 2, 5, 1, 3, 6, 10, 9, 11, 13, 12, 4, 14, 8, 15, 7];
export function recommendation(d, id) {
  const q = topicOf(d, id);
  const machines = order.map((v) => id + v * 10);
  const candidate =
    machines.find((m) => !d.cases[m]) ??
    machines.find((m) => d.stamps[m] !== 2) ??
    machines[q.samples % 16];
  return q.last?.machine ?? candidate;
}
const reach = [4, 6, 8, 4, 12, 6, 5, 10, 8, 9];
export function practice(d, id) {
  const q = topicOf(d, id);
  const machine = id + 10 * order[(q.samples + q.field) % 16];
  const c = commissions[machine];
  const goal = c.goal;
  const level = Math.min(reach[id], 1 + Math.floor(q.credit / 2) + Number(q.credit === 12) * 5);
  const start = prepare(id, goal, level, mix(id + q.samples * 89));
  // At the bench only the basic handles move. A copied job keeps swapped handles.
  return { machine: id, source: machine, start, target: goal, links: 0 };
}
export function model(card) {
  const r = {
    config: { machine: card.machine },
    dial: card.start,
    target: card.target,
    links: card.links,
  };
  const minimum = solution(r).length;
  for (const key of card.record) {
    r.dial = transform(shape(r), r.dial, physical(r, key === 'T' ? 'tap' : 'press'));
    r.links++;
  }
  return { ...r, minimum, done: equal(r.dial, r.target) };
}
export function assign(s, id, copy = null) {
  const d = s.headworks;
  if (!nat(id) || !systems[id] || d.active || s.active || s.cup?.race) return s;
  if (copy && (!validPair(copy) || copy.machine % 10 !== id)) return s;
  const card = copy ?? practice(d, id);
  const bench = { ...card, hints: false, undo: 0, record: '' };
  return { ...s, headworks: { ...d, school: { ...d.school, focus: id, bench } } };
}
export function rehearse(s, a) {
  const d = s.headworks,
    school = d.school,
    card = school.bench;
  if (d.active || s.active || s.cup?.race || !card || model(card).done) return s;
  let bench = { ...card };
  if (a === 'hint') bench.hints = true;
  else if (a === 'back' || a === 'reset') {
    if (!card.record) return s;
    bench.record = a === 'back' ? card.record.slice(0, -1) : '';
    bench.undo++;
  } else if (a === 'tap' || a === 'press') {
    if (card.record.length >= 256) return s;
    bench.record += a === 'tap' ? 'T' : 'P';
  } else return s;
  const after = model(bench),
    q = topicOf(d, school.focus);
  let topics = school.topics;
  if (after.done) {
    const clean = !bench.hints && !bench.undo && bench.record.length === after.minimum;
    const result = {
      ...q,
      credit: Math.min(12, q.credit + 1 + Number(clean)),
      samples: q.samples + 1,
      clean: q.clean + Number(clean),
    };
    topics = { ...topics, [school.focus]: result };
  }
  return { ...s, headworks: { ...d, school: { ...school, topics, bench } } };
}
export function preview(r, a) {
  const next = transform(shape(r), r.dial, physical(r, a));
  return {
    move: system(r)[physical(r, a)],
    value: system(r).read(next),
    changed: !equal(r.dial, next),
    finish: equal(next, r.target),
  };
}
function prefix(a, b) {
  for (let i = 0; i < a.length; i++)
    if (a.slice(i).every((v, j) => b[j] === v)) return a.length - i;
  return 0;
}
const steps = (n) => n + ' ' + (n === 1 ? 'step' : 'steps');
const taps = (n) => n + ' ' + (n === 1 ? 'move' : 'moves');
export function explain(r) {
  const [a, b] = r.dial,
    [x, y] = r.target;
  const next = solution(r);
  if (!next.length) return 'The reading matches.';
  const button = physical(r, next[0]);
  const action = next[0] === 'tap' ? 'Tap' : 'Press';
  const what = action + ' · ' + system(r)[button] + '. ';
  switch (shape(r)) {
    case 0: {
      const n = (x + 11 - a) % 11;
      return what + 'The forward gap is ' + n + '. Three-mark steps can jump over a full turn.';
    }
    case 1:
      return (
        what +
        (button === 'press'
          ? 'Bring another shutter to the front before changing it.'
          : 'Only the first shutter can flip. Move it along when ready.')
      );
    case 2:
      return (
        what +
        (y === b
          ? 'The right side is set. Advance the left by ' + steps((x + 5 - a) % 5) + '.'
          : 'The right wheel needs ' +
            steps((y + 5 - b) % 5) +
            '. Only the two-wheel control advances it.')
      );
    case 3:
      return (
        what +
        (button === 'press'
          ? 'Reverse direction before travelling further.'
          : 'The next stop is ' +
            (((a + (b ? 5 : 1)) % 6) + 1) +
            '. Finish with the correct wind direction.')
      );
    case 4:
      return (
        what +
        ((y - b + 4) % 4
          ? 'The minute hand needs at least ' +
            taps((y - b + 4) % 4) +
            ' with the quarter-hour control.'
          : 'The minutes match. Only a two-hour step leaves them unchanged.')
      );
    case 5:
      return (
        what +
        (button === 'tap'
          ? 'Bring a different pair to the top of the stack.'
          : 'Exchange the top two blocks before moving the stack again.')
      );
    case 6:
      return (
        what +
        'The register already ends in ' +
        prefix(r.dial, r.target) +
        ' matching lamps. Send the next lamp from the left of the target.'
      );
    case 7:
      return (
        what +
        (button === 'tap'
          ? 'Left rises to ' + ((a + 1) % 6) + '. A swap can carry that height across.'
          : 'Bring the opposite weight to the lifting side.')
      );
    case 8:
      return (
        what +
        (button === 'tap'
          ? 'The left basin gives one measure to its neighbour. The total remains six.'
          : 'Rotate the basins. The middle one will be on the left.')
      );
    case 9:
      return (
        what +
        (button === 'tap'
          ? 'Only the north-west arrow turns in place.'
          : 'Move the lower left arrow to the upper left before turning again.')
      );
  }
}
export function review(r) {
  if (!r.safety)
    return 'Look for the red crosses. Guard when the count reaches one, or call riggers for longer cover.';
  if (r.done === 'Try again')
    return 'Save a lift for long crossings. Calm turns remove the deadline while you learn this setting.';
  if (r.rewinds) return 'Guard before resting. That keeps the loose pawl from rolling back a move.';
  if (r.spills) return 'A perfect guard at one beat stalls the machine and returns three stamina.';
  if (r.inefficient)
    return 'Compare the next two settings at the bench. Try to make every adjustment bring the target closer.';
  if (law(r) === 4)
    return 'Each handle has its own plate. Keep the surveyors ready to cross between them.';
  return 'A clean reading. Try the next rule for this instrument or take a harder assignment.';
}
