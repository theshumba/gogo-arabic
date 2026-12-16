// Each pasture keeps a small, independent family register. Days and growth are
// game turns. The two inherited traits are not a model of animal genetics.
export const capacity = 8;
export const breeds = [
  {
    names: ['Puddle', 'Pebble', 'Splash', 'Rush', 'Dawn', 'Rain', 'Brook', 'Lake'],
    young: 'Duckling',
    adult: 'Duck',
    coats: ['Brown', 'Grey'],
    home: 'Reed house',
    care: ['Bring feed', 'Fill bathing pool', 'Line nests'],
  },
  {
    names: ['Saffron', 'Sesame', 'Atlas', 'Cedar', 'Amber', 'Copper', 'Olive', 'Reed'],
    young: 'Foal',
    adult: 'Horse',
    coats: ['Chestnut', 'Black'],
    home: 'Stable',
    care: ['Bring hay', 'Brush coats', 'Lay bedding'],
  },
  {
    names: ['Cloud', 'Hazel', 'Cotton', 'Flint', 'Snow', 'Ash', 'Bramble', 'Oak'],
    young: 'Lamb',
    adult: 'Sheep',
    coats: ['White', 'Grey'],
    home: 'Fold',
    care: ['Bring grass', 'Brush fleece', 'Lay straw'],
  },
];
export const chores = [
  ['Spring', 'Mend the fence', 'zahra'],
  ['Summer', 'Stretch a shade cloth', 'qumash'],
  ['Autumn', 'Fill the water store', 'maa'],
  ['Winter', 'Seal the windbreak', 'rih'],
];
export const seasonOf = (p) => Math.floor(p.day / 3) % 4;
export const traits = ['Calm', 'Watchful', 'Curious', 'Patient'];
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
    const coatFrom = (id + mother.id + father.id) % 2;
    herd.push({
      id,
      born: day,
      parents,
      family: [...mother.family, ...father.family, id],
      coat: herd[parents[coatFrom]].coat,
      trait: herd[parents[1 - coatFrom]].trait,
      female: id % 2 === 0,
      needs: newNeeds(),
      trust: 0,
      restUntil: 0,
    });
    expecting = null;
  }
  return { day, herd, expecting, prepared: false };
}

export const prompts = ['maraa', 'maa', 'malja', 'riaya', 'qati'];
export const wordFor = (p, kind) => prompts[(p.day + kind) % prompts.length];
export function mentor(state, kind, answer) {
  const p = state.pastures?.[kind];
  if (!p || !canRest(p) || p.taught || wordFor(p, kind) !== answer) return state;
  return {
    ...state,
    pastures: { ...state.pastures, [kind]: { ...p, taught: true } },
    care: state.care.map((friend, i) =>
      i === kind ? { ...friend, bond: Math.min(30, friend.bond + 1) } : friend
    ),
  };
}
