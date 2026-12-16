// A read-only bridge for other activities. These helpers never mutate saves.
export const storageKey = 'gogo-revamp:field-guide-v1';
export const companions = {
  duck: { name: 'Duck', role: 'Scout', scout: true },
  horse: { name: 'Horse', role: 'Mount', mount: true },
  sheep: { name: 'Sheep', role: 'Grazer', graze: true },
  goose: { name: 'Goose', role: 'Lookout', scout: true },
  camel: { name: 'Camel', role: 'Pack mount', mount: true, supply: true },
  cow: { name: 'Cow', role: 'Meadow keeper', graze: true },
  chicken: { name: 'Chicken', role: 'Forager', supply: true },
};
export const core = ['duck', 'horse', 'sheep'];
export function companionCare(s, id) {
  const slot = core.indexOf(id);
  return slot >= 0 ? s?.care?.[slot] : s?.reserve?.helpers?.[id];
}
export function getTrailBonuses(s) {
  const id = s?.reserve?.lead ?? core[s?.friend];
  const profile = companionCare(s, id);
  const empty = {
    id: null,
    name: 'None',
    role: 'Resting',
    mount: false,
    scout: false,
    graze: false,
    supply: false,
    bond: 0,
  };
  if (
    !id ||
    !Object.hasOwn(companions, id) ||
    !Number.isInteger(profile?.bond) ||
    profile.bond < 1 ||
    !Array.isArray(profile.needs) ||
    profile.needs.length !== 3 ||
    !profile.needs.every((n) => Number.isInteger(n) && n >= 0 && n < 6)
  )
    return empty;
  return { ...empty, ...companions[id], id, bond: Math.min(30, profile.bond) };
}
export function loadTrailBonuses(storage) {
  try {
    return getTrailBonuses(JSON.parse((storage ?? globalThis.localStorage).getItem(storageKey)));
  } catch {
    return getTrailBonuses(null);
  }
}
