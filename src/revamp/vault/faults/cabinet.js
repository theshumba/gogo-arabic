// The final fault is tied to its own governor. Each job can be left on
// the bench. Save control presses, never a guessed reading or reward.
import { validOutcome, reply } from './post.js';
import { shutters } from './diagrams/shutters.js';
import { wheels } from './diagrams/wheels.js';
import { wind } from './diagrams/wind.js';
import { clocks } from './diagrams/clocks.js';
import { press } from './diagrams/press.js';
import { lamps } from './diagrams/lamps.js';
import { weights } from './diagrams/weights.js';
import { waterways } from './diagrams/waterways.js';
import { crossings } from './diagrams/crossings.js';
import { drums } from './diagrams/drums.js';
import { move, aligned, unwind, diagram, rescue } from './instrument.js';

export const cabinets = [
  drums,
  shutters,
  wheels,
  wind,
  clocks,
  press,
  lamps,
  weights,
  waterways,
  crossings,
];
export const faults = cabinets.flat().sort((a, b) => a.id - b.id);
export const byId = Object.fromEntries(faults.map((p) => [p.id, p]));
const known = (id) => Number.isInteger(id) && Object.hasOwn(byId, id);
const empty = () => ({ tape: '', help: false });
export const fresh = () => ({ open: null, work: {}, best: {}, gold: {}, mail: {}, reading: false });
export function readCabinet(raw) {
  const c = fresh();
  if (!raw || typeof raw !== 'object') return c;
  if (known(raw.open)) c.open = raw.open;
  for (const p of faults) {
    const { id } = p;
    const work = raw.work?.[id];
    if (work) {
      const state = unwind(p, work.tape);
      if (state) c.work[id] = { tape: work.tape, help: work.help === true };
    }
    const best = raw.best?.[id];
    if (!best) continue;
    const last = unwind(p, best);
    if (!last || !aligned(p, last)) continue;
    c.best[id] = best;
    if (validOutcome(raw.mail?.[id])) c.mail[id] = raw.mail[id];
    if (id === c.open && raw.reading === true) c.reading = true;
    if (raw.gold?.[id] === 1 && diagram(p).par.length === best.length) c.gold[id] = 1;
  }
  return c;
}
export function gauge(c, id) {
  const panel = byId[id];
  const { tape, help } = c.work[id] ?? empty();
  const state = unwind(panel, tape);
  const plan = diagram(panel),
    par = plan.par.length;
  const next = rescue(panel, tape);
  const done = aligned(panel, state);
  const best = c.best[id];
  const gold = !!c.gold[id];
  return { panel, tape, help, state, done, par, next, best, gold };
}
export function adjust(s, id, action) {
  const h = s.headworks;
  if (!h || h.active || s.active || s.cup?.race || s.underways?.active || !known(id)) return s;
  const c = h.faults ?? fresh();
  let add = 0;
  const update = (props) => ({
    ...s,
    bolts: s.bolts + add,
    headworks: { ...h, faults: { ...c, ...props } },
  });
  if (action === 'visit')
    return c.open === id && !c.reading ? s : update({ open: id, reading: false });
  if (c.open !== id) return s;
  if (action === 'close') return update({ open: null, reading: false });
  if (action === 'post') return c.best[id] ? update({ reading: !c.reading }) : s;
  if (c.reading) {
    if (!c.best[id] || typeof action !== 'string') return s;
    const before = c.mail[id];
    const result = reply(id, before, action);
    return before === result ? s : update({ mail: { ...c.mail, [id]: result } });
  }
  const { panel, tape, help, state, done, par, best, gold, next: guide } = gauge(c, id);
  const keep = (tape, help) => update({ work: { ...c.work, [id]: { tape, help } } });
  if (action === 'reset') return tape || help ? keep('', false) : s;
  if (action === 'undo') return tape && !done ? keep(tape.slice(0, -1), true) : s;
  if (action === 'hint') return help || done ? s : keep(tape, true);
  if (done || guide.rewind || tape.length >= 144) return s;
  const next = move(panel, state, action);
  if (!next) return s;
  const record = tape + action;
  if (!aligned(panel, next)) return keep(record, help);
  if (!best && !Number.isSafeInteger(s.bolts + 1)) return s;
  add = best ? 0 : 1;
  return update({
    work: { ...c.work, [id]: { tape: record, help } },
    best: best && best.length <= record.length ? c.best : { ...c.best, [id]: record },
    gold: !gold && !help && record.length === par ? { ...c.gold, [id]: 1 } : c.gold,
  });
}
