import { start, configuration, allowed, actionNames, step } from './round.js';
import { gardens } from './calls.js';
import { tools } from './tools.js';

// Keep player commands instead of copying the moving parts of a round.
// Only the current shift is resumed. A medal can never pay out on load.
const safe = (x, limit) => Number.isInteger(x) && x >= 0 && x <= limit;
const key = (c) => [c.garden, c.edition, c.mode].join('/');
export const fresh = () => ({ config: configuration(), active: null, records: {} });
const tidy = (c) => configuration(c.garden, c.edition, c.tool, c.mode);
const front = (s) => s.active?.run;
const live = (r) => !!r && !r.done;
export function openLog(raw) {
  const s = fresh();
  if (!raw || !allowed(raw.config)) return s;
  s.config = tidy(raw.config);
  for (const g of gardens)
    for (let j = 0; j < 3; j++)
      for (let m = 0; m < 3; m++) {
        const k = [g.id, j, m].join('/'),
          v = raw.records?.[k];
        if (
          v &&
          safe(v.turns, m === 1 ? 320 : 1200) &&
          v.turns > 0 &&
          safe(v.tool, tools.length - 1)
        ) {
          s.records[k] = {
            turns: v.turns,
            tool: v.tool,
            read: v.read === true,
            clear: v.clear === true,
          };
        }
      }
  const a = raw.active;
  if (!Array.isArray(a) || a.length > 7400) return s;
  let r = start(s.config);
  for (const cmd of a) {
    if (typeof cmd !== 'string' || cmd.length > 12 || r.done) return s;
    const next = step(r, cmd);
    if (next === r) return s;
    r = next;
  }
  s.active = { tape: a.slice(), run: r };
  return s;
}
export const pack = (s) => ({
  config: s.config,
  records: s.records,
  active: s.active?.tape ?? null,
});
export const choose = (s, config) =>
  !s.active && allowed(config) ? { ...s, config: tidy(config) } : s;
export const leave = (s) => ({ ...s, active: null });
export const begin = (s) => (s.active ? s : { ...s, active: { tape: [], run: start(s.config) } });
export const has = (s, garden) => Object.keys(s.records).some((k) => k.startsWith(garden + '/'));
export const shift = (s, cmd) => {
  const r = front(s);
  const noop = { book: s, bolts: 0 };
  if (!live(r)) return noop;
  const n = step(r, cmd);
  if (n === r) return noop;
  let tape = s.active.tape;
  // Keep one exact, canonical setup before each stroke. Moving a cursor
  // for a long time must not crowd an actual beat out of the local save.
  if (!actionNames.includes(cmd)) {
    const local = tape.findLastIndex((t) => actionNames.includes(t));
    const preserve = tape.slice(0, local + 1);
    const picks = tape.slice(local + 1);
    if (picks.includes('english') || cmd === 'english') preserve.push('english');
    if (picks.includes('help') || cmd === 'help') preserve.push('help');
    if (picks.some((t) => t.startsWith('tool@')) || cmd.startsWith('tool@'))
      preserve.push('tool@' + n.tool);
    if (picks.some((t) => t.startsWith('sleeve@')) || cmd.startsWith('sleeve@'))
      preserve.push('sleeve@' + n.sleeve);
    preserve.push((n.lock ? 'lock@' : 'aim@') + n.aim);
    tape = preserve;
  } else tape = [...tape, cmd];
  const book = { ...s, active: { tape, run: n } };
  if (n.done !== 'restored') return { book, bolts: 0 };
  const id = key(n),
    best = s.records[id];
  const clean = !n.help && !n.english && !n.mistakes;
  const newBest = !best || best.turns > n.turns;
  const record = {
    turns: newBest ? n.turns : best.turns,
    tool: newBest ? n.tool : best.tool,
    read: clean || !!best?.read,
    clear: !n.spill || !!best?.clear,
  };
  book.records = { ...s.records, [id]: record };
  return { book, bolts: has(s, n.garden) ? 0 : 2 };
};
export function draft(s, queue) {
  const r = front(s);
  return queue.reduce((state, cmd) => step(state, cmd), r);
}
export function newPage(s) {
  const c = s.config;
  for (let i = 1; i <= gardens.length * 3; i++) {
    const garden = (i + c.garden) % gardens.length;
    const edition = (c.edition + Math.floor((i + c.garden) / gardens.length)) % 3;
    const config = configuration(garden, edition, garden, c.mode);
    if (!s.records[key(config)]) return choose(leave(s), config);
  }
  return leave(s);
}
