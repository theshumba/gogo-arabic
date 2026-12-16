import { WORLDS, isReached } from '../atlas.js';

export function metTeacher({ facts: f = {} } = {}) {
  return !!(f.metTasnim || f.scriptPassed || f.libraryMasterPassed || f.boundManuscript);
}
export function petitions(storage) {
  try {
    const { requests } = JSON.parse(
      (storage || globalThis.localStorage).getItem('gogo-revamp:careers-v1') || '{}'
    );
    return Object.entries(requests?.entries || {}).filter(
      ([id, r]) =>
        /^PET-(OAS|LIB|MKT|FRM|CMP|MTN|CST|PAL)-[1-6]$/.test(id) && [5, 6, 7].includes(r?.step)
    ).length;
  } catch {
    return 0;
  }
}
export function courtOpen(opening, place, count = petitions()) {
  const f = opening?.facts || {};
  return !!(
    f.palaceArrivalPassed ||
    f.royalMasterPassed ||
    f.boundManuscript ||
    (count >= 2 && isReached(WORLDS[7], opening, place))
  );
}
const worldNames = [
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
export function knownPlace(name, opening, place) {
  const f = opening?.facts || {},
    w = WORLDS[worldNames.indexOf(name)];
  if (name === 'Home') return !!(f.boundManuscript && f.heardMumRoad);
  if (!w) return false;
  return !!(
    f.boundManuscript ||
    f[w.master.fact] ||
    (name === 'Oasis' ? f.errand : isReached(w, opening, place))
  );
}
