import { districtOf, worldOf, isReached, districtDone, masterDone } from '../atlas.js';
import { stories, byCode } from './collection.js';
import { hasSeaAnswer } from '../mumsRoad/archive.js';
import { middle } from './extra.js';
export const journalKey = 'gogo-revamp:journal-v1';
const group = new Map(
  stories.map((s) => [s.id, [s.start, ...(middle[s.id] || []), { ...s.end, after: s.after }]])
);
export const itinerary = (id) => group.get(id) || [];
// With older saves the one evening had already been told during
// homecoming. Only new homecomings point to a separate telling.
export const carriesSeaAnswer = (f, storage) =>
  !!(f.heardMumRoad && (!f.seaLetterNeeded || f.jarAnswered || hasSeaAnswer(storage)));
const empty = () => ({ version: 1, records: {} });
const object = (o) => o && typeof o === 'object' && !Array.isArray(o);
export function restore(raw) {
  const j = empty();
  if (!raw) return j;
  const data = typeof raw === 'string' ? JSON.parse(raw) : raw;
  if (data?.version !== 1 || !object(data.records)) throw new Error('This thread cannot be read.');
  for (const [id, r] of Object.entries(data.records)) {
    const route = itinerary(id);
    if (
      !route.length ||
      !object(r) ||
      !Number.isInteger(r.step) ||
      r.step < 0 ||
      r.step > route.length ||
      (r.step > 0 && (!Number.isInteger(r.pick) || !byCode[id].choices[r.pick])) ||
      (r.step === 0 && r.pick != null)
    )
      throw new Error('This knot cannot be read.');
    j.records[id] = {
      step: r.step,
      pick: r.pick ?? null,
      slips: Number.isInteger(r.slips) ? r.slips & ((1 << route.length) - 1) : 0,
      helped: Number.isInteger(r.helped) ? r.helped & ((1 << route.length) - 1) : 0,
      read: r.step === 0 && r.read === true,
      left: r.step === 0 && r.left === true,
      returned: r.returned === true,
      post: r.post === true,
    };
  }
  return j;
}
export function loadJournal(storage) {
  try {
    return restore((storage ?? globalThis.localStorage).getItem(journalKey));
  } catch {
    return { ...empty(), locked: true };
  }
}
export function writeJournal(j, storage) {
  if (j.locked) return false;
  try {
    (storage ?? globalThis.localStorage).setItem(journalKey, JSON.stringify(restore(j)));
    return true;
  } catch {
    return false;
  }
}
const blank = {
  step: 0,
  pick: null,
  read: false,
  helped: 0,
  slips: 0,
  left: false,
  returned: false,
  post: false,
};
function canMeet(contact, opening, here) {
  const district = districtOf(contact.place),
    world = worldOf(contact.place);
  if (!district || !world) return false;
  if (contact.place === here || districtDone(opening, district) || masterDone(opening, world))
    return true;
  if (district.id === 'spring' && opening.facts?.springVisit) return true;
  if (district === world.districts[0]) return isReached(world, opening, here);
  return false;
}
export function visitState(s, j, opening, here, storage) {
  const f = opening?.facts || {},
    r = j.records[s.id] || blank,
    route = itinerary(s.id),
    last = route.length - 1;
  if (!f.errand || (!r.step && s.needs && !f[s.needs])) return null;
  if (!j.records[s.id] && !canMeet(s.start, opening, here)) return null;
  const done = r.step > last,
    at = route[Math.min(r.step, last)];
  // CST-1 has two later meetings. Ask at the kitchen table before
  // copying Mum’s words. Once copied, the journal itself carries them.
  const letter =
    s.id === 'CST-1' && r.step === 1 && f.heardMumRoad && !carriesSeaAnswer(f, storage);
  const gate = letter || (at.after && !f[at.after]);
  const walking = s.id === 'HOME-3' && r.step > 0 && r.pick === 0 && !r.post;
  const nearby = here === at.place;
  const ready = !!(!gate && (nearby || (!walking && canMeet(at, opening, here))));
  const phase = done
    ? 'done'
    : r.left
      ? 'aside'
      : !ready
        ? 'waiting'
        : !r.step && r.read
          ? 'decision'
          : 'read';
  const scene = typeof at.scene === 'function' ? at.scene(f) : at.scene;
  const district = districtOf(at.place),
    who = at.who;
  const where = district.en;
  const destination = letter
    ? 'Mum’s road · Coast · The letter. Ask at the kitchen table, then read her words here.'
    : gate
      ? s.destination ||
        {
          boundManuscript: 'Take the eighth page to Sakina.',
          heardMumRoad: 'Hear Mum’s account of the journey at home.',
          royalMasterPassed: 'Earn the eighth page at the palace.',
          campMasterPassed: 'Finish your time at the camp.',
          campStoriesPassed: 'Finish the story circle at camp.',
          provisionsPassed: 'Visit both doors at the produce square.',
          roadOpen: 'Learn the village words with Shaykh Tariq.',
        }[at.after] ||
        'Carry on with the journey.'
      : who + ' · ' + where;
  return {
    s,
    at,
    scene,
    phase,
    who,
    where,
    nearby,
    walking,
    ready,
    destination,
    r,
    choice: s.choices[r.pick],
    done,
    steps: route.length,
    last: r.step === last,
  };
}
export function available(j, opening, here, storage) {
  const rank = (v) =>
    (v.done ? 50 : v.phase === 'waiting' ? 30 : v.phase === 'aside' ? 20 : 0) +
    (v.nearby ? 0 : 5) +
    (v.r.step ? 0 : 1);
  return stories
    .map((s) => visitState(s, j, opening, here, storage))
    .filter(Boolean)
    .sort((a, b) => rank(a) - rank(b));
}
// A caller cannot use a stale prompt, a different traveller's id, or a later
// answer to skip a meeting. All state changes are synchronous and serialisable.
export function decide(j, opening, here, id, step, action, value, storage) {
  const s = Object.hasOwn(byCode, id) && byCode[id];
  if (!s) return j;
  const v = visitState(s, j, opening, here, storage);
  if (!v || v.done || step !== v.r.step) return j;
  const r = { ...v.r };
  if (action === 'post' && v.walking) r.post = true;
  else if (action === 'return' && r.left && v.ready) {
    r.left = false;
    r.returned = true;
  } else if (action === 'decline' && step === 0 && v.phase === 'decision') {
    r.left = true;
  } else if (
    action === 'promise' &&
    v.phase === 'decision' &&
    Number.isInteger(value) &&
    s.choices[value]
  ) {
    r.pick = value;
    r.step = 1;
    r.read = false;
  } else if (v.phase === 'read' && action === 'assist') r.helped |= 1 << step;
  else if (v.phase === 'read' && action === 'answer') {
    const q = v.at.reading;
    if (![q.answer, ...q.others].includes(value)) return j;
    if (value !== q.answer) r.slips |= 1 << step;
    else if (!step) r.read = true;
    else r.step++;
  } else return j;
  return { ...j, records: { ...j.records, [id]: r } };
}
export function contactTip(opening, place, person, storage) {
  if (!opening?.facts?.errand || !person) return;
  const j = loadJournal(storage);
  const next = available(j, opening, place, storage).filter(
    (v) => v.nearby && v.at.person === person
  );
  const f = opening.facts;
  if (
    place === 'downstairs' &&
    person === 'umm' &&
    f.boundManuscript &&
    f.heardMumRoad &&
    (j.records['CST-1']?.step === 1 || (f.jarStory && !f.jarAnswered)) &&
    !carriesSeaAnswer(f, storage)
  )
    return { id: 'mumsRoad', entry: 'MUM-CST-4', label: 'Ask about the sea' };
  const knot =
    next.find((v) => v.s.id === 'CST-1' && v.r.step === 1 && v.ready) ||
    next.find((v) => v.ready && !v.done);
  if (knot)
    return {
      id: 'thread',
      entry: knot.s.id,
      label: knot.r.left ? 'Ask again' : knot.r.step ? 'Untie a knot' : 'A promise',
    };
  if (next.some((v) => v.done))
    return { id: 'thread', entry: next.find((v) => v.done).s.id, label: 'Remember' };
}
export function orderFor(s, step) {
  const q = itinerary(s.id)[step].reading;
  let n = 5381;
  for (const c of s.id + '@' + step + q.ar) n = (Math.imul(n, 33) ^ c.charCodeAt(0)) >>> 0;
  const results = [...q.others];
  if (n % 2) results.reverse();
  results.splice((n >>> 3) % 3, 0, q.answer);
  return results;
}
export function truthCount(v) {
  let n = 0;
  for (let i = 0; i < v.r.step + Number(v.r.read); i++)
    if (!((v.r.helped | v.r.slips) & (1 << i))) n++;
  return n;
}
