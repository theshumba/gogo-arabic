import { getTrailBonuses } from './companion.js';

export const benefit = {
  duck: 'Two extra ring marks on low-tide casts.',
  horse: 'Wind no longer speeds up insect sweeps.',
  sheep: 'An extra scoop of compost at harvest.',
  goose: 'Three extra size marks on prime-tide casts.',
  camel: 'Travel needs do not rise on every third tide.',
  cow: 'Restores a reed bed when you clear litter.',
  chicken: 'Two extra ring marks for insect sweeps.',
};
export const watchBenefit = 'A patrol clears one disturbance mark after every third outing here.';
export function licensed(s, pet = getTrailBonuses(s)) {
  return pet.id && s.reserve.badges?.[pet.id] ? pet.id : null;
}
// The household is authoritative. Rebuild the guide's badge index if an
// interrupted write saved a shift but not its field guide consequences.
export function readBadges(s, t) {
  const badges = s.reserve.badges ?? {};
  const ids = Object.keys(t.keepers?.service ?? {}).filter(
    (id) => t.keepers.service[id].count >= 3
  );
  if (ids.length === Object.keys(badges).length && ids.every((id) => badges[id])) return s;
  return { ...s, reserve: { ...s.reserve, badges: Object.fromEntries(ids.map((k) => [k, true])) } };
}
