import { routes } from './works.js';
import { commissions } from './commissions.js';

// Dispatches are local to the Cisterns. Each district contains ten route
// IDs, with two actual work sites to choose from on each of three visits.
export const districts = [
  [
    'The bakery line',
    'The oven lane has no morning supply.',
    'Flour mill',
    'Public well',
    'The first bread cart is back on its morning round.',
    'khubz',
  ],
  [
    'The quiet library',
    'The paper hall and the reading courtyard share a blocked pipe.',
    'Paper hall',
    'Courtyard tap',
    'The bookbinder brings fresh pages out to the courtyard.',
    'kitab',
  ],
  [
    'The stranded post',
    'Mail bags are waiting on opposite banks.',
    'Ferry winch',
    'Covered landing',
    'The evening mail can cross the river again.',
    'risala',
  ],
  [
    'One dry terrace',
    'Three rows of seedlings are waiting for the upper channel.',
    'Seed store',
    'Garden channel',
    'The gardeners open a second strip for the school.',
    'nabta',
  ],
  [
    'The cloth queue',
    'Woven cloth is piling up at the wash house.',
    'Loom shed',
    'Wash house',
    'Clean cloth hangs along both sides of the lane.',
    'qumash',
  ],
  [
    'A late market',
    'The weighing hall is closed on market morning.',
    'Fruit scales',
    'Cart crossing',
    'The fruit sellers return with the first crates.',
    'mizan',
  ],
  [
    'Night landing',
    'The outer landing cannot see the last boat.',
    'Glass room',
    'Lamp tower',
    'The new lights lead the last ferry to the pier.',
    'fanus',
  ],
  [
    'The missing hour',
    'The two clocks above the rail station disagree.',
    'Minute workshop',
    'Signal clock',
    'Both platforms display the same departure.',
    'waqt',
  ],
  [
    'The travelling class',
    'A visiting class needs the lower canal crossing.',
    'Bridge gear',
    'School landing',
    'The class reaches the school garden before noon.',
    'masar',
  ],
  [
    'Orchard shift',
    'The harvest crews are sharing one working lift.',
    'Basket hoist',
    'Storage canal',
    'Two carts can leave the orchard at once.',
    'salla',
  ],
  [
    'Spring under stone',
    'The lower spring has stopped reaching the stone cutters.',
    'Stone press',
    'Lower basin',
    'Water returns to the workshop fountain.',
    'sakhra',
  ],
  [
    'A route for every home',
    'The district is opening its last two streets together.',
    'Pipe workshop',
    'Household line',
    'Water runs from the last courtyard to the newest home.',
    'bayt',
  ],
].map(([name, issue, work, publicSite, ending, word], i) => ({
  name,
  issue,
  sites: [work, publicSite],
  ending,
  word,
  id: i,
}));
export const stages = ['First supply', 'Join the branches', 'Open the main'];
export const scales = [10, 20, 40];
export const dispatchNames = ['Workshop', 'Public works'];
export const seasonOf = (x) => ['Spring', 'Summer', 'Autumn', 'Winter'][x % 4];
export const villages = (d, index) => d?.events?.[index] ?? [];
export function territory(course) {
  return Math.floor(course / 10);
}
export function benefitAt(d, course) {
  const rows = villages(d, territory(course));
  return { tools: rows.filter((x) => x === 0).length, water: rows.filter((x) => x === 1).length };
}
export function incident(d, region, side) {
  const district = districts[region],
    index = villages(d, region).length;
  if (!district || index > 2 || ![0, 1].includes(side)) return null;
  const course = region * 10 + index * 3 + side;
  const machine = (region * 31 + index * 47 + side * 71) % commissions.length;
  const size = scales[index],
    variant = (region + 3 * side + index) % 8;
  return {
    region,
    side,
    index,
    machine,
    course,
    size,
    variant,
    target: district.sites[side],
    place: routes[course].district,
    title: stages[index],
    benefit:
      side === 0
        ? 'Start with 15 more charge in each crew.'
        : 'Add one safety point to each stage.',
    conditions: [
      'Any leader',
      'First surge arrives earlier',
      'The last phase has a shorter deadline',
    ][index],
  };
}
export function dispatch(d, region, side, base) {
  const job = incident(d, region, side);
  if (!job) return null;
  const { course, machine, size, variant, index } = job;
  return {
    ...base,
    course,
    machine,
    size,
    variant,
    fair: null,
    cupRun: null,
    event: { region, side, index },
  };
}
export function eventValid(d, c) {
  if (!c.event) return true;
  const { region, side, index } = c.event;
  const match = incident(d, region, side);
  return (
    !!match &&
    index === match.index &&
    ['machine', 'course', 'size', 'variant'].every((k) => match[k] === c[k])
  );
}
export function complete(d, c) {
  if (!c.event || !eventValid(d, c)) return d;
  const { region, side } = c.event;
  const log = [...villages(d, region), side];
  return { ...d, events: { ...d.events, [region]: log } };
}
export const eventCount = (d) => districts.filter((x) => villages(d, x.id).length === 3).length;
