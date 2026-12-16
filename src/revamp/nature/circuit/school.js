// A quiet route rehearsal. The animal always stops at water, a fence, the
// keeper, or a marked point. Commands count, real time never does.
import { places, directions, vectors, distance, path } from './places.js';
import { ledger, write, season, staff } from './league.js';
export const terms = [
  {
    name: 'First errands',
    mode: 'Deliver a note to one mat.',
    rule: 'One to three squares at a time.',
    award: 'Two extra walking steps per league break.',
    word: 'waraqa',
  },
  {
    name: 'The shady lane',
    mode: 'Check the shade marker on the way to the mat.',
    rule: 'Single steps and long calls. Long calls stop at a wall or a mark.',
    award: 'First rest of each league walk is free.',
    word: 'zill',
  },
  {
    name: 'The seed carriers',
    mode: 'Collect two seed bags in either order, then stop at the mat.',
    rule: 'One, two or three squares per call.',
    award: 'Bring extra compost from each new league venue.',
    word: 'badhra',
  },
  {
    name: 'The lantern round',
    mode: 'Turn on both lamp markers, then come back to the starting mat.',
    rule: 'Long calls stop at walls and marks. Short calls move one square.',
    award: 'Clear a disturbance on the first visit to each league venue.',
    word: 'misbah',
  },
];
export const directionWords = { up: 'shamal', right: 'sharq', down: 'janub', left: 'gharb' };
export const turnArrows = { up: '↑', right: '→', down: '↓', left: '←' };
const courses = [
  [0, 1, 3, 2, 4, 10, 7],
  [3, 7, 4, 8, 5, 6, 10],
  [1, 10, 0, 2, 6, 3, 7],
  [8, 11, 9, 6, 2, 4, 5],
];
const signs = [
  [5, 1, 4, 0, 6, 5, 2],
  [2, 4, 0, 5, 2, 0, 4],
  [0, 3, 6, 5, 4, 1, 6],
  [2, 1, 0, 5, 1, 4, 3],
];
export const spanOf = (term) => (term % 2 ? [1, 20] : [1, 2, 3]);
export function programme(s, kind, member, day) {
  const animal = s.pastures?.[kind]?.herd?.[member];
  const a = staff(s, kind, member, day);
  const learned = terms.map((_, n) => animal?.signals?.[n] ?? null);
  const active = learned.some((v) => v?.day === day);
  const rule =
    a?.rule ||
    (!animal
      ? 'Choose an adult at the paddock.'
      : active
        ? 'One new lesson each day. You can revisit completed lessons.'
        : '');
  return { a, animal, learned, rule };
}
function chooseMarks(m, goal, term) {
  const pool = term === 1 ? m.trees : m.posts;
  const free = [...m.floor].filter(
    (p) =>
      p !== m.start &&
      p !== m.stall &&
      p !== goal &&
      !m.pads.includes(p) &&
      path(m, m.stall, p, new Set([m.start]))
  );
  const choices = free.filter((n) => pool.some((object) => distance(n, object) === 1));
  const near = choices.sort((a, b) => distance(a, goal) - distance(b, goal))[0];
  const far = choices.sort((a, b) => distance(b, near) - distance(a, near))[0];
  return [[], [near], [near, far], [far, near]][term];
}
const coursesByKind = new Map();
export function practiceMap(kind, term) {
  const k = term * 7 + kind;
  if (coursesByKind.has(k)) return coursesByKind.get(k);
  const id = courses[term][kind],
    m = places[id],
    mat = signs[term][kind];
  const goal = term === 3 ? m.stall : m.pads[mat],
    marks = chooseMarks(m, goal, term);
  const model = { m, id, term, mat, marks, goal, finished: (1 << marks.length) - 1 };
  const best = plan(model, { position: m.stall, found: 0 }).length;
  const sheet = { ...model, best };
  coursesByKind.set(k, sheet);
  return sheet;
}
export function command(model, state, dir, span) {
  if (!directions.includes(dir) || !spanOf(model.term).includes(span)) return null;
  const { m, marks, goal } = model;
  let position = state.position,
    found = state.found;
  const route = [];
  for (let i = 0; i < span; i++) {
    const next = position + vectors[dir];
    if (!m.floor.has(next) || next === m.start) break;
    route.push(next);
    position = next;
    const slot = marks.indexOf(next);
    if (slot >= 0) {
      found |= 1 << slot;
      break;
    }
    if (next === goal) break;
  }
  return route.length ? { position, route, found } : null;
}
export function success(model, state) {
  return state.found === model.finished && state.position === model.goal;
}
export function plan(model, from) {
  if (success(model, from)) return [];
  const queue = [[from, []]],
    seen = new Set([from.position * 4 + from.found]);
  for (const [state, via] of queue)
    for (const dir of directions)
      for (const span of spanOf(model.term).slice().reverse()) {
        const next = command(model, state, dir, span);
        if (!next) continue;
        const code = next.position * 4 + next.found;
        if (seen.has(code)) continue;
        const path = [...via, [dir, span]];
        if (success(model, next)) return path;
        queue.push([next, path]);
        seen.add(code);
      }
  throw Error('No route to the rehearsal mat');
}
export function readLesson(s) {
  const lesson = ledger(s).school;
  if (
    !lesson ||
    ![lesson.kind, lesson.member, lesson.term, lesson.day, lesson.found].every(Number.isInteger) ||
    lesson.kind < 0 ||
    lesson.kind >= 7 ||
    lesson.term < 0 ||
    lesson.term >= 4 ||
    !s.pastures?.[lesson.kind]?.herd?.[lesson.member] ||
    !Array.isArray(lesson.route) ||
    lesson.route.length > 120
  )
    return null;
  const model = practiceMap(lesson.kind, lesson.term);
  let base = { position: model.m.stall, found: 0 };
  for (const pair of lesson.route) {
    if (!Array.isArray(pair) || pair.length !== 2) return null;
    const after = command(model, base, pair[0], pair[1]);
    if (!after) return null;
    base = after;
  }
  if (base.position !== lesson.position || base.found !== lesson.found) return null;
  return lesson;
}
export function openLesson(s, kind, member, term, day) {
  const p = programme(s, kind, member, day);
  if (!p.animal || p.a.rule || !terms[term] || (p.rule && !p.learned[term]) || ledger(s).run)
    return s;
  const m = practiceMap(kind, term).m;
  return write(s, { school: { day, kind, member, term, position: m.stall, found: 0, route: [] } });
}
export function call(s, day, dir, span) {
  const l = readLesson(s);
  if (!l || l.route.length >= 120) return s;
  const { kind, member, term } = l,
    model = practiceMap(kind, term);
  if (success(model, l)) return s;
  const p = programme(s, kind, member, day);
  if (p.a.rule || (p.rule && !p.learned[term])) return s;
  const next = command(model, l, dir, span);
  if (!next) return s;
  const after = {
    ...l,
    position: next.position,
    found: next.found,
    route: [...l.route, [dir, span]],
  };
  let updated = write(s, { school: after });
  if (success(model, next)) {
    const past = s.pastures[kind],
      first = p.learned[term];
    const best = Math.min(first?.best ?? Infinity, after.route.length);
    const signal = { day: first?.day ?? day, best, season: season(first?.day ?? day) };
    const herd = past.herd.map((a) =>
      a.id !== member
        ? a
        : {
            ...a,
            signals: { ...a.signals, [term]: signal },
            trust: Math.min(30, a.trust + Number(!first)),
          }
    );
    updated = { ...updated, pastures: { ...s.pastures, [kind]: { ...past, herd } } };
  }
  return updated;
}
export function rewind(s) {
  const l = readLesson(s);
  if (!l?.route.length) return s;
  const model = practiceMap(l.kind, l.term);
  if (success(model, l)) return s;
  let base = { position: model.m.stall, found: 0 };
  const route = l.route.slice(0, -1);
  for (const pair of route) base = command(model, base, ...pair);
  return write(s, { school: { ...l, route, position: base.position, found: base.found } });
}
export function closeLesson(s) {
  return write(s, { school: null });
}
