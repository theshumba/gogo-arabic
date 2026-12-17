import { onDuty } from './rangers/benefit.js';
import {licensed} from './benefits.js';
// Common names from the project's licensed Kenmi animal sheets. The locations,
// individual behaviour and keeper instructions belong to the game.
import { maps, start, features, pathTo, neighboursOf } from './grounds.js';
import { companions, core, getTrailBonuses, companionCare } from './companion.js';

export const aid = {
  grain: ['Scatter the keeper’s grain', 'salla'],
  hay: ['Leave hay at the manger', 'maraa'],
  water: ['Refill the trough', 'maa'],
  quiet: ['Close the noisy path', 'masar'],
  cover: ['Restore shelter', 'malja'],
  bank: ['Clear the water’s edge', 'maa'],
};
const species = (name, route, signs, invite, story, after, word, report) => ({
  name,
  route,
  signs,
  invite,
  story,
  after,
  word,
  report,
});
export const wildlife = {
  duck: species(
    'Duck',
    ['sign', 'flowers', 'palm'],
    [
      'The lowest plank is dotted with wet prints.',
      'A down feather has caught on a stem.',
      'You hear a quick splash beyond the trunk.',
    ],
    'grain',
    'The keeper has left a basket of grain beside the open pen.',
    'A duck waddles out of the shade and looks back for you.',
    'salla'
  ),
  frog: species(
    'Frog',
    ['rock', 'well', 'flowers'],
    [
      'Two damp marks, a gap, then two more.',
      'The sound stops when the bucket clatters.',
      'A little ripple closes around a green back.',
    ],
    'bank',
    'A strip of discarded cloth is floating along the bank.',
    'A frog settles on a flat stone above the water.',
    'maa',
    'The keeper found an illegal collection box by the pond. Nobody is to approach it.'
  ),
  horse: species(
    'Horse',
    ['tree', 'rock', 'sign'],
    [
      'A fresh horseshoe print presses into the sand.',
      'A loose strand of mane lies on the stone.',
      'The keeper points out a trail across the pier.',
    ],
    'hay',
    'The stable has a bundle of hay ready for the manger.',
    'The mare walks over and stands still beside the mounting block.',
    'hisan'
  ),
  swan: species(
    'Swan',
    ['well', 'flowers', 'palm'],
    [
      'A long white feather brushes the well rope.',
      'Bent stems mark a path down the bank.',
      'There is a white shape under the pier.',
    ],
    'quiet',
    'A crowd is gathering by the pier. The keeper asks for a quieter route.',
    'The swan steps out beside the pier.',
    'masar',
    'The keeper has intercepted an illegal attempt to take a swan from the pier.'
  ),
  camel: species(
    'Camel',
    ['rock', 'tree', 'well'],
    [
      'A broad print has left a hollow beside the rock.',
      'The camel caravan rested here a little while ago.',
      'A long shadow falls across the bucket.',
    ],
    'water',
    'The trough is empty after the morning crossing.',
    'The camel lowers its head and the herder waves you over.',
    'jamal'
  ),
  vulture: species(
    'Vulture',
    ['palm', 'flowers', 'sign'],
    [
      'A wide shadow passes over the leaves.',
      'A second shadow circles the sleeping camp.',
      'The ranger is watching the ridge.',
    ],
    'quiet',
    'Visitors have crowded the ridge. A quiet path would leave the lookout clear.',
    'High above you, the bird glides back across the ridge.',
    'himaya',
    'The keeper has a report of illegal bird trapping near the lookout. Stay by the sign.'
  ),
  goose: species(
    'Goose',
    ['well', 'tree', 'rock'],
    [
      'A white feather turns in a puddle.',
      'Three loud calls come from the far end of the lane.',
      'Something has knocked over the feed basket.',
    ],
    'grain',
    'A basket of grain is ready for the keeper’s geese.',
    'The goose checks both sides of the gate before stepping through.',
    'salla'
  ),
  mouse: species(
    'Mouse',
    ['flowers', 'palm', 'sign'],
    [
      'A few seeds are missing from a fallen head.',
      'Tiny tracks run just below the trunk.',
      'You notice a narrow gap under the board.',
    ],
    'cover',
    'The stack of branches beside the hedge has fallen apart.',
    'A mouse darts into the sheltered gap.',
    'malja'
  ),
  sheep: species(
    'Sheep',
    ['flowers', 'sign', 'tree'],
    [
      'A twist of wool clings to the tallest stem.',
      'Split hoof marks cross the path.',
      'A low bleat comes from the far side of the tree.',
    ],
    'hay',
    'The keeper needs fresh hay taken to the manger.',
    'The ewe joins the flock, still watching you.',
    'ghanam'
  ),
  capybara: species(
    'Capybara',
    ['palm', 'well', 'rock'],
    [
      'A wide trail cuts through the damp grass.',
      'The keeper has seen a brown head above the water.',
      'A ripple spreads across the plunge pool.',
    ],
    'bank',
    'The spring outlet is clogged with litter.',
    'A capybara surfaces in the cool water.',
    'maa',
    'A patrol has stopped an illegal wildlife shipment. The keeper recognises the animal from this pool.'
  ),
  cow: species(
    'Cow',
    ['sign', 'palm', 'well'],
    [
      'A broken reed lies beside two deep hoof prints.',
      'The herder’s basket is hanging on the trunk.',
      'The lowing seems close enough to touch.',
    ],
    'water',
    'The herder wants a full trough before the cattle return.',
    'The cow stops to drink before heading into the meadow.',
    'baqara'
  ),
  chicken: species(
    'Chicken',
    ['rock', 'flowers', 'tree'],
    [
      'Three fine marks fan out across the dust.',
      'Something has scratched away the loose soil.',
      'A small cluck answers the keeper.',
    ],
    'grain',
    'The keeper points to the grain in the feed basket.',
    'A hen trots out with a leaf stuck to one foot.',
    'qati'
  ),
};
export const plantNames = ['Mint', 'Thyme', 'Sunflower', 'Basil'];
export const blankZone = () => ({
  slot: 0,
  found: 0,
  step: 'tracks',
  round: 0,
  pressure: 0,
  cleaned: 0,
  compost: 1,
  plots: [null, null, null, null],
  harvest: 0,
  visits: 0,
  position: start,
  follow: null,
});
export const newReserve = () => ({
  zones: {},
  book: {},
  helpers: {},
  photos: [],
  lead: null,
  ride: false,
  gardenAwards: [],
  exhibits: [],
  runs: {},
  tanks: [[], []],
  tankIndex: 0,
  cups: {},
  cup: null,
  bugLog: {},
  bugTarget: null,
  film: 0,
});
export function keep(s, patch) {
  return { ...s, reserve: { ...s.reserve, ...patch } };
}
export function zone(s) {
  return s.reserve.zones[s.site] ?? blankZone();
}
export function changeZone(s, patch) {
  const next = keep(s, { zones: { ...s.reserve.zones, [s.site]: { ...zone(s), ...patch } } });
  if (patch.plots && environment(next).mix === 4 && !s.reserve.gardenAwards.includes(s.site)) {
    return keep(next, { gardenAwards: [...s.reserve.gardenAwards, s.site] });
  }
  return next;
}
export function selectSite(s, i) {
  if (!maps[i] || i === s.site || s.reserve.cup) return s;
  return keep({ ...s, site: i, target: null, contest: null }, { bugTarget: null });
}
export const animalId = (s) => maps[s.site].guests[zone(s).slot];
export const isDomestic = (id) => !!companions[id];
export const entries = Object.keys(wildlife);
export const homeOf = (id) => maps.findIndex((m) => m.guests.includes(id));
export const countPages = (s) => Object.keys(s.reserve.book).length;
export function nextTrack(s) {
  const z = zone(s),
    entry = wildlife[animalId(s)];
  return z.step === 'tracks' ? entry.route[z.found] : z.step === 'report' ? 'keeper' : null;
}
export function trailGoal(s) {
  const z = zone(s),
    map = maps[s.site],
    next = nextTrack(s);
  if (next) return map.items[next];
  if (z.step === 'watch') return map.homes[z.slot];
  return null;
}
export function selectTrail(s, id) {
  const site = homeOf(id);
  if (site < 0 || s.reserve.cup) return s;
  const next = selectSite(s, site);
  if (animalId(next) === id) return next;
  // Switching between the two animals never erases an open report.
  const z = zone(next);
  const other = z.paused ?? {};
  return changeZone(next, {
    slot: maps[site].guests.indexOf(id),
    found: other.found ?? 0,
    step: other.step ?? 'tracks',
    round: other.round ?? 0,
    paused: { found: z.found, step: z.step, round: z.round },
  });
}
export function restartTrail(s) {
  if (zone(s).step !== 'complete') return s;
  return changeZone(s, { round: zone(s).round + 1, step: 'tracks', found: 0 });
}
export function trace(s, feature) {
  const id = animalId(s),
    z = zone(s),
    entry = wildlife[id];
  if (!features[feature]) return [s, 'Try a landmark on the path.'];
  if (nextTrack(s) !== feature) return [s, features[feature][0] + '. No fresh track here.'];
  if (z.step === 'report') {
    const next = changeZone(s, { step: 'recover' });
    return [
      next,
      'Report received. The keeper’s team takes the animal to safety. Help them prepare the return.',
    ];
  }
  const step =
    z.found < 2 ? 'tracks' : entry.report && !s.reserve.book[id]?.rescued ? 'report' : 'invite';
  return [changeZone(s, { found: z.found + 1, step }), entry.signs[z.found]];
}
export function invite(s, choice) {
  const entry = wildlife[animalId(s)],
    z = zone(s);
  if (z.step !== 'invite') return s;
  if (choice !== entry.invite) return s;
  return changeZone(s, { step: 'watch' });
}
export const offerChoices = (id) => {
  const choices = isDomestic(id) ? ['grain', 'water', 'hay'] : ['quiet', 'bank', 'cover'];
  const n = entries.indexOf(id) % 3;
  return choices.slice(n).concat(choices.slice(0, n));
};
const basePet = () => ({ bond: 0, needs: [0, 0, 0] });
export function updateCare(s, id, fn) {
  const slot = core.indexOf(id);
  if (slot >= 0) return { ...s, care: s.care.map((p, i) => (i === slot ? fn(p) : p)) };
  if (!companions[id]) return s;
  return keep(s, {
    helpers: { ...s.reserve.helpers, [id]: fn(companionCare(s, id) ?? basePet()) },
  });
}
export function takeAlong(s, id) {
  if (!companions[id] || !companionCare(s, id)) return s;
  const friend = core.indexOf(id);
  return keep(
    { ...s, friend: friend < 0 ? s.friend : friend },
    { lead: friend < 0 ? id : null, ride: false }
  );
}
export const leadId = (s) => s.reserve.lead ?? core[s.friend];
export function saddle(s) {
  return getTrailBonuses(s).mount ? keep(s, { ride: !s.reserve.ride }) : s;
}
export function finishVisit(s) {
  const z = zone(s),
    id = animalId(s);
  if (z.step !== 'watch') return s;
  const previous = s.reserve.book[id] || { visits: 0 };
  const entry = {
    ...previous,
    visits: previous.visits + 1,
    turn: s.turn,
    rescued: !!wildlife[id].report,
  };
  let next = keep(changeZone(s, { step: 'complete', visits: z.visits + 1 }), {
    book: { ...s.reserve.book, [id]: entry },
  });
  if (isDomestic(id))
    next = updateCare(next, id, (p) => ({ ...p, bond: Math.min(30, p.bond + 2) }));
  return next;
}
export function travelNeeds(s) {
  const id = leadId(s);
  if(licensed(s)==='camel'&&s.turn%3===2)return s;
  if (getTrailBonuses(s).trait === 'Patient' && s.turn % 2 === 1) return s;
  return updateCare(s, id, (p) => ({
    ...p,
    needs: p.needs.map((n, i) => Math.min(6, n + Number(s.turn % (i + 1) === 0))),
  }));
}
export function practiceCare(s, id) {
  if (!companionCare(s, id)) return s;
  return updateCare(s, id, (pet) => ({
    ...pet,
    needs: [0, 0, 0],
    bond: Math.min(30, pet.bond + 1),
  }));
}
// Match three or four cues, with a visible prompt for anyone still learning the words.
export const cueWords = ['maa', 'malja', 'riaya', 'masar'];
export function carePattern(id, round, level = 3) {
  let seed = (entries.indexOf(id) + 3) * 17 + round * 13;
  return Array.from({ length: level }, (_, i) => {
    seed = (seed * 37 + 17 + i * 11) % 997;
    return cueWords[seed % 4];
  });
}
export function environment(s) {
  const z = zone(s),
    plants = z.plots.filter((p) => p?.[1] === 2);
  const kinds = new Set(plants.map((p) => p[0]));
  const water = Math.max(0, 4 - Math.floor(z.pressure / 2));
  const shade = s.tended[s.site];
  return {
    water,
    shade,
    bloom: plants.length,
    mix: kinds.size,
    health: water + shade + kinds.size,
  };
}
export function prepareRelease(s) {
  if (zone(s).step !== 'recover') return s;
  const { water, shade, bloom } = environment(s);
  if (water < 3 || (!shade && !bloom)) return s;
  return changeZone(s, { step: 'invite' });
}
export function cleanBank(s) {
  const z = zone(s);
  if (z.pressure <= 0) return s;
  const local=licensed(s)==='cow'?{...s,tended:s.tended.map((n,i)=>i===s.site?Math.min(4,n+1):n)}:s;
  return changeZone(local, {
    pressure: Math.max(0, z.pressure - 4),
    cleaned: z.cleaned + 1,
    compost: Math.min(9, z.compost + 1),
  });
}
export function plant(s, slot, type) {
  const z = zone(s);
  if (!plantNames[type] || !Number.isInteger(slot) || slot < 0 || slot > 3 || z.plots[slot])
    return s;
  return changeZone(s, { plots: z.plots.map((p, i) => (i === slot ? [type, 0, false] : p)) });
}
export function waterGarden(s) {
  return changeZone(s, { plots: zone(s).plots.map((p) => p && [p[0], p[1], p[1] < 2]) });
}
export function compost(s, slot) {
  const z = zone(s);
  if (!z.compost || !z.plots[slot] || z.plots[slot][1] >= 2) return s;
  return changeZone(s, {
    compost: z.compost - 1,
    plots: z.plots.map((p, i) => (i === slot ? [p[0], p[1] + 1, false] : p)),
  });
}
export function harvest(s, i) {
  const z = zone(s);
  if (z.plots[i]?.[1] !== 2) return s;
  return changeZone(s, {
    harvest: z.harvest + 1,
    plantReturns: [...new Set([...(Array.isArray(z.plantReturns) ? z.plantReturns : []), z.plots[i][0]])].filter(n => Number.isInteger(n) && n >= 0 && n < 4),
    compost: Math.min(
      9,
      z.compost +
        1 +
        Number(getTrailBonuses(s).supply) + Number(licensed(s)==='sheep') +
        Number(getTrailBonuses(s).trait === 'Curious')
    ),
    plots: z.plots.map((p, j) => (i === j ? null : p)),
  });
}
// Nothing deteriorates off-screen. Each tide acts only on the station the player visits.
export function tide(s, { rain = false, outing = false } = {}) {
  const z = zone(s);
  const localOutings = (z.localOutings ?? 0) + Number(outing);
  const { quiet, water } = outing ? onDuty(s, localOutings) : {};
  // Two helpers can cover more days but never grow a bed twice on one tide.
  const plots = z.plots.map((p) => p && [
    p[0], Math.min(2, p[1] + Number(!!(p[2] || rain || water))), false,
  ]);
  const localTides = (z.localTides ?? 0) + 1;
  const neighbours = outing && !!z.signed && localOutings % 2 === 0;
  const patrol=outing&&localOutings%3===0&&maps[s.site].guests.some(id=>!isDomestic(id)&&s.reserve.badges?.[id]);
  const pressure = Math.min(8, Math.max(0, z.pressure + (outing ? 1 : -1) - Number(neighbours)-Number(patrol)-Number(!!quiet)));
  return changeZone({ ...s, turn: s.turn + 1 }, { plots, pressure, localOutings, localTides });
}
// Survey race. Walking through the four markers in a smart order beats a straight
// countdown, so players using a keyboard, touch or reduced motion can all race.
export const gates = ['tree', 'flowers', 'rock', 'sign'];
export function shortestLap(map, from = start, targets = gates) {
  if (!targets.length) return 0;
  return Math.min(
    ...targets.map((id) => {
      const path = pathTo(map, from, map.items[id]);
      return (
        path.length +
        shortestLap(
          map,
          path.at(-1) ?? from,
          targets.filter((k) => k !== id)
        )
      );
    })
  );
}
export function startLap(s) {
  return changeZone(s, {
    position: start,
    follow: null,
    lap: { steps: 0, seen: [], par: shortestLap(maps[s.site]) },
  });
}
export function walk(s, to, from) {
  const z = zone(s),
    map = maps[s.site];
  if (!neighboursOf(z.position).includes(to) || map.solids.has(to) || from !== z.position) return s;
  const lap = z.lap ? { ...z.lap, steps: z.lap.steps + 1 } : null;
  return changeZone(s, { position: to, follow: from, lap });
}
export function checkGate(s, id) {
  const z = zone(s),
    m = maps[s.site];
  if (
    !z.lap ||
    !gates.includes(id) ||
    z.lap.seen.includes(id) ||
    !neighboursOf(m.items[id]).includes(z.position)
  )
    return s;
  const lap = { ...z.lap, seen: [...z.lap.seen, id] };
  if (lap.seen.length < gates.length) return changeZone(s, { lap });
  const next = changeZone(s, { lap: null });
  const best = Math.min(s.reserve.runs[s.site] ?? Infinity, lap.steps);
  return keep(next, {
    runs: { ...s.reserve.runs, [s.site]: best },
    lastLap: { ...lap, site: s.site },
  });
}
export function awardRank(s) {
  const scores = [
    countPages(s),
    s.bugs.length,
    Object.keys(s.guide).length,
    Object.values(s.reserve.book).filter((a) => a.rescued).length,
    s.reserve.gardenAwards.length,
    Object.keys(s.reserve.runs).length,
  ];
  const medals = [
    scores[0] >= 3,
    scores[1] >= 6,
    scores[2] >= 10,
    scores[3] >= 1,
    scores[4] >= 1,
    scores[5] >= 1,
  ];
  const names = ['Trainee', 'Observer', 'Tracker', 'Guide', 'Keeper', 'Steward', 'Warden'];
  return {
    name: names[medals.filter(Boolean).length],
    scores,
    medals,
    targets: [3, 6, 10, 1, 1, 1],
    labels: ['Animals', 'Insects', 'Fish', 'Rescues', 'Mixed gardens', 'Survey races'],
  };
}
