import { traits, companionCare, paddockIds } from './companion.js';
import { keep, updateCare, takeAlong } from './wildlife.js';
export { traits };
// Each pasture keeps a small, independent family register. Days and growth are
// game turns. The two inherited traits are not a model of animal genetics.
export const capacity = 8;
export const breeds = [
  {
    names: ['Puddle', 'Pebble', 'Splash', 'Rush', 'Dawn', 'Rain', 'Brook', 'Lake'],
    young: 'Duckling',
    adult: 'Duck',
    coats: ['Brown', 'Grey', 'White'],
    home: 'Reed house',
    care: ['Bring feed', 'Fill bathing pool', 'Line nests'],
  },
  {
    names: ['Saffron', 'Sesame', 'Atlas', 'Cedar', 'Amber', 'Copper', 'Olive', 'Reed'],
    young: 'Foal',
    adult: 'Horse',
    coats: ['Chestnut', 'Black', 'Grey'],
    home: 'Stable',
    care: ['Bring hay', 'Brush coats', 'Lay bedding'],
  },
  {
    names: ['Cloud', 'Hazel', 'Cotton', 'Flint', 'Snow', 'Ash', 'Bramble', 'Oak'],
    young: 'Lamb',
    adult: 'Sheep',
    coats: ['White', 'Grey', 'Brown'],
    home: 'Fold',
    care: ['Bring grass', 'Brush fleece', 'Lay straw'],
  },

  {
    names: ['Fern', 'Pearl', 'Shell', 'Ash', 'Reed', 'Silver', 'Cove', 'Willow'],
    young: 'Gosling',
    adult: 'Goose',
    coats: ['White', 'Grey', 'Pale grey'],
    home: 'Pond shelter',
    care: ['Scatter feed', 'Refill pool', 'Line nests'],
  },
  {
    names: ['Sand', 'Ochre', 'Clay', 'Flint', 'Rose', 'Jasper', 'Dune', 'Salt'],
    young: 'Calf',
    adult: 'Camel',
    coats: ['Sandy', 'Brown', 'Cream'],
    home: 'Caravan yard',
    care: ['Fill trough and bring hay', 'Brush coats', 'Check shade'],
  },
  {
    names: ['Buttercup', 'Clover', 'Birch', 'Barley', 'Daisy', 'Nutmeg', 'Ginger', 'Peach'],
    young: 'Calf',
    adult: 'Cow',
    coats: ['Brown', 'Black', 'White'],
    home: 'Cattle shed',
    care: ['Set out hay', 'Brush coats', 'Lay straw'],
  },
  {
    names: ['Pip', 'Pea', 'Oat', 'Rye', 'Hazel', 'Corn', 'Cherry', 'Flax'],
    young: 'Chick',
    adult: 'Chicken',
    coats: ['White', 'Brown', 'Black'],
    home: 'Hen house',
    care: ['Bring feed', 'Refresh bath', 'Line nests'],
  },
];
export const chores = [
  ['Spring', 'Mend the fence', 'zahra'],
  ['Summer', 'Stretch a shade cloth', 'qumash'],
  ['Autumn', 'Fill the water store', 'maa'],
  ['Winter', 'Seal the windbreak', 'rih'],
];
export const seasonOf = (p) =>
  Math.floor(Number.isInteger(p.houseDay) ? p.houseDay / 7 : p.day / 3) % 4;

export const stage = (p, a) => (p.day - a.born < 3 ? 'Young' : 'Adult');
export const mood = (a) =>
  a.needs[0]
    ? 'Hungry'
    : a.needs[1]
      ? 'Needs grooming'
      : a.needs[2]
        ? 'Needs shelter care'
        : 'Settled';
const ready = (a) => !a.needs.some(Boolean);
const newNeeds = () => [true, true, true];
export function pasture() {
  return {
    day: 0,
    prepared: false,
    expecting: null,
    herd: Array.from({ length: 4 }, (_, id) => ({
      id,
      born: -6 - id,
      coat: id % 2,
      trait: id,
      female: id < 2,
      parents: [],
      family: [id],
      needs: newNeeds(),
      trust: 0,
      restUntil: 0,
    })),
  };
}
export function care(p, task, only) {
  if (!(task >= 0 && task < 3 && Number.isInteger(task))) return p;
  return {
    ...p,
    herd: p.herd.map((a) => {
      if (!a.needs[task] || (only != null && a.id !== only)) return a;
      return {
        ...a,
        needs: a.needs.map((n, i) => (i === task ? false : n)),
        trust: Math.min(30, a.trust + 1),
      };
    }),
  };
}
export function reason(p, f, m) {
  const mother = p.herd[f],
    father = p.herd[m];
  if (p.expecting) return 'A new arrival is on the way.';
  if (p.herd.length >= capacity) return 'Every shelter space is taken.';
  if (!mother?.female || father?.female !== false) return 'Choose one female and one male.';
  if (mother.family.some((id) => father.family.includes(id)))
    return 'These two share family. Choose unrelated parents.';
  if ([mother, father].some((a) => stage(p, a) !== 'Adult')) return 'Both parents must be adults.';
  if ([mother, father].some((a) => a.restUntil > p.day)) return 'These parents need more rest.';
  if (!p.prepared || !p.herd.every(ready)) return 'Finish the daily care and seasonal task first.';
  if ([mother, father].some((a) => a.trust < 3))
    return 'Build three trust points with each parent.';
  return '';
}
export function pair(p, f, m) {
  return reason(p, f, m) ? p : { ...p, expecting: { parents: [f, m], due: p.day + 2 } };
}
export const canRest = (p) => p.prepared && p.herd.every(ready);
export function advance(p) {
  if (!canRest(p)) return p;
  const day = p.day + 1;
  const herd = p.herd.map((a) => ({ ...a, needs: newNeeds() }));
  let expecting = p.expecting;
  if (expecting?.due === day) {
    const parents = expecting.parents;
    const [mother, father] = parents.map((i) => herd[i]);
    const id = herd.length;
    mother.restUntil = father.restUntil = day + 3;
    const coatFrom = (id + father.id) % 2;
    const paleVariant =
      mother.trust >= 6 && father.trust >= 6 && mother.coat !== father.coat && day % 4 === 0;

    herd.push({
      id,
      born: day,
      parents,
      family: [...mother.family, ...father.family, id],
      coat: paleVariant ? 2 : herd[parents[coatFrom]].coat,
      variant: paleVariant,
      birthSeason: seasonOf({ ...p, day }),
      trait: herd[parents[1 - coatFrom]].trait,
      female: id % 2 === 0,
      needs: newNeeds(),
      trust: 0,
      restUntil: 0,
    });
    expecting = null;
  }
  return { day, herd, expecting, prepared: false, ...(p.loft ? { loft: p.loft } : {}) };
}

export const prompts = ['maraa', 'maa', 'malja', 'riaya', 'qati'];
export const wordFor = (p, kind) => prompts[(p.day + kind) % prompts.length];
export function mentor(state, kind, answer) {
  const p = state.pastures?.[kind];
  if (
    !p ||
    !canRest(p) ||
    p.taught ||
    wordFor(p, kind) !== answer ||
    !companionCare(state, paddockIds[kind])
  )
    return state;

  return updateCare(
    { ...state, pastures: { ...state.pastures, [kind]: { ...p, taught: true } } },
    paddockIds[kind],
    (friend) => ({ ...friend, bond: Math.min(30, friend.bond + 1) })
  );
}
export function assignmentRule(p, a) {
  if (!a || stage(p, a) !== 'Adult') return 'Young animals stay at home.';
  if (a.restUntil > p.day || p.expecting?.parents.includes(a.id))
    return 'Parents stay with the family during rest days.';
  if (a.trust < 6 || a.needs.some(Boolean))
    return 'Reach six trust and finish care to help on trails.';
  return '';
}
export function trainAdult(s, kind, focus) {
  const id = paddockIds[kind],
    p = s.pastures?.[kind];
  if (!p || !companionCare(s, id) || assignmentRule(p, p.herd[focus])) return s;
  const earned = updateCare(s, id, (friend) => ({ ...friend, bond: Math.max(1, friend.bond) }));
  return takeAlong(keep(earned, { trained: { ...s.reserve.trained, [id]: focus } }), id);
}
