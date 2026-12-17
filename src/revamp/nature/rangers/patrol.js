import { maps } from '../grounds.js';
import { animalId, wildlife, keep, zone, homeOf, environment } from '../wildlife.js';
import { notes } from './notes.js';
import { at, covers, stops } from './spans.js';

export const shifts = ['Guide the visitors', 'Water the garden'];
const valid = (i, n) => Number.isInteger(i) && i >= 0 && i < n;
export const list = maps.flatMap((m) => m.guests);
const care = {
  duck: [1, 0],
  frog: [2, 1],
  horse: [1, 0],
  swan: [2, 1],
  camel: [1, 0],
  vulture: [1, 2],
  goose: [2, 0],
  mouse: [1, 1],
  sheep: [2, 0],
  capybara: [2, 2],
  cow: [1, 1],
  chicken: [2, 1],
};
export function question(note, bits) {
  const seen = note.signs.map(([i]) => i);
  for (const i of stops(bits)) if (seen.includes(i)) return i;
  if (!covers(bits, note.stop[0])) return note.stop[0];
  return -1;
}
export function safePath(note) {
  for (let i = 0; i < 8; i++) if (question(note, i) < 0) return i;
  throw Error('Missing crossing for ' + note.title);
}
export const finished = (s, id) =>
  s.reserve.crossings?.[id]?.step === 5 && !!s.reserve.book?.[id]?.visits;
export const countFinished = (s) => list.filter((id) => finished(s, id)).length;
export function ready(s, id = animalId(s)) {
  const [shade, mix] = care[id];
  const home = environment(s);
  const trace = s.reserve.book?.[id];
  const report = !!wildlife[id].report;
  const needs = [
    {
      key: 'trail',
      label: report ? 'Record a safe release on the trail' : 'Enter the sighting in Tracks & Wings',
      done: !!trace?.visits && (!report || !!trace.rescued),
    },
    { key: 'water', label: 'Clean water', value: home.water, min: 3, done: home.water >= 3 },
    {
      key: 'shade',
      label: 'Beds of reeds',
      value: home.shade,
      min: shade,
      done: home.shade >= shade,
    },
  ];
  if (mix)
    needs.push({
      key: 'mix',
      label: 'Kinds of flower in bloom',
      value: home.mix,
      min: mix,
      done: home.mix >= mix,
    });
  return needs;
}
export function patrol(s, id = animalId(s)) {
  const n = notes[id],
    record = s.reserve.crossings?.[id] ?? {};
  const local = s.reserve.zones[homeOf(id)]?.localTides ?? 0;
  const good = valid(record.bits, 8);
  const start = safePath(n) ^ [7, 3, 5, 6, 3, 5, 7, 6, 5, 3, 6, 7][list.indexOf(id)];
  let step = valid(record.step, 6) ? record.step : 0;
  if (step >= 4 && (!good || question(n, record.bits) !== -1)) step = 3;
  if (step === 5 && (!finished(s, id) || !valid(record.shift, 2))) step = 4;
  return {
    step,
    bits: step >= 3 && good ? record.bits : start,
    ...(step === 5
      ? { shift: record.shift, opened: valid(record.opened, local + 1) ? record.opened : local }
      : {}),
  };
}
export function observe(s, type, value) {
  const id = animalId(s),
    n = notes[id];
  const record = patrol(s, id);
  const { step, bits } = record;
  if (s.reserve.cup || zone(s).lap) return s;
  function save(delta) {
    return keep(s, { crossings: { ...s.reserve.crossings, [id]: { ...record, ...delta } } });
  }
  if (type === 'sign' && step < 2 && n.signs[step][0] === value) return save({ step: step + 1 });
  if (type === 'report' && step === 2 && value === n.answer) return save({ step: 3 });
  if (type === 'move' && step === 3 && valid(value, 6) && !covers(bits, value))
    return save({ bits: bits ^ (1 << (value % 3)) });
  if (type === 'submit' && step === 3 && question(n, bits) === -1) return save({ step: 4 });
  if (type === 'work' && valid(value, 2)) {
    if (step === 4 && ready(s).every((x) => x.done))
      return save({ step: 5, shift: value, opened: zone(s).localTides ?? 0 });
    if (step === 5 && value !== record.shift) return save({ shift: value });
  }
  return s;
}
export function progress(s) {
  const id = animalId(s),
    n = notes[id],
    rec = patrol(s, id),
    { step, bits } = rec;
  const later = step === 5 && (zone(s).localTides ?? 0) > rec.opened;
  const marks = step === 5 ? [] : n.signs.slice(0, step).map(([spot]) => spot);
  const stats = environment(s);
  const view = {
    site: s.site,
    marked: marks,
    bits: step >= 3 ? bits : null,
    built: step === 5,
    restored: later,
    clean: stats.shade > 0,
    guest: step === 5 ? id : null,
    returnTo: n.signs[0][0],
  };
  return {
    rec,
    n,
    view,
    id,
    marks,
    step,
    later,
    path: stops(bits)
      .map((i) => at(s.site, i))
      .join(' · '),
    title: wildlife[id].name,
    police: !!wildlife[id].report,
    visit: ready(s),
    done: countFinished(s),
  };
}
export function directions(site, n, bits) {
  const issue = question(n, bits);
  if (issue === -1) return 'The route is clear. Send the plan to the keeper.';
  if (issue === n.stop[0]) return 'Both quiet spots are clear. Check the public stop in the note.';
  return (
    'The route still crosses a quiet spot at the ' +
    at(site, issue).toLowerCase() +
    '. Try the other landing in that column.'
  );
}
