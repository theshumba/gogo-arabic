// These are station assignments in the game's aquarium survey, not fish
// range, diet or habitat claims. New IDs come after the first 300.
export const poles = ['Bamboo', 'Cork', 'Ash', 'Willow'];
export const baits = ['Bread', 'Peas', 'Corn', 'Wheat'];
export const baitEffects = [
  'Broadens the ring',
  'Slows the net',
  'Adds four size marks',
  'Calms wind and preserves one bank on a clean survey',
];
export const poleEffects = [
  'Steady pace',
  'Quicker sweep',
  'Slower sweep',
  'Wider ring on a rising or falling tide',
];
const extraGear = [
  [3, 0],
  [3, 1],
  [3, 2],
  [3, 3],
  [0, 3],
  [1, 3],
  [2, 3],
  [0, 2],
  [1, 1],
  [2, 0],
];
export function gear(id) {
  if (id < 300) return { site: Math.floor(id / 50), pole: id % 3, bait: Math.floor(id / 3) % 3 };
  const [pole, bait] = extraGear[(id - 300) % 10] ?? [0, 0];
  return { site: Math.floor((id - 300) / 10), pole, bait };
}
// One surface, one shaded, one fast and one quiet zone at each station.
export const banks = [
  [
    ['Lily shelf', 'zahra'],
    ['Willow fringe', 'shajara'],
    ['Mill run', 'maa'],
    ['Shallow pond', 'birka'],
  ],
  [
    ['Painted rail', 'lawh'],
    ['Pier shadow', 'zill'],
    ['Breakwater', 'sakhra'],
    ['Tender pool', 'qarib'],
  ],
  [
    ['Sand spit', 'raml'],
    ['Palm cove', 'nakhla'],
    ['Inlet', 'masabb'],
    ['Quiet beach', 'diffa'],
  ],
  [
    ['Yellow buoy', 'color_yellow'],
    ['Hull shadow', 'zill'],
    ['Wake lane', 'masar'],
    ['Blue buoy', 'color_blue'],
  ],
  [
    ['Sunlit steps', 'shams'],
    ['Rock ledge', 'sakhra'],
    ['White water', 'color_white'],
    ['Garden pool', 'hadiqa'],
  ],
  [
    ['Quay lantern', 'fanus'],
    ['Covered landing', 'malja'],
    ['Ferry crossing', 'abbara'],
    ['Sail loft', 'shiraa'],
  ],
];
export const habitats = ['Surface', 'Shade', 'Channel', 'Backwater'];
export const surveyZone = (id) => (Math.floor(id / 9) + gear(id).site * 2 + id) % 4;
export const waters = (id) => banks[gear(id).site][surveyZone(id)];
export const rigs = [
  { name: 'Plain line', hint: 'An even sweep in every zone.' },
  {
    name: 'Cork float',
    hint: 'Add three ring marks at the surface. The sweep speeds up elsewhere.',
  },
  { name: 'Lantern reel', hint: 'Slow the sweep in shade. The ring narrows elsewhere.' },
  { name: 'Long handle', hint: 'Add five size marks in channels. Faster in still water.' },
  { name: 'Fine mesh', hint: 'Keep the backwater quiet on a good lift. Slightly narrower ring.' },
];
export function surveyRule(s, id, wind, tide) {
  const bed = surveyZone(id),
    gear = s.reserve.rig ?? 0;
  const matched = bed === gear - 1;
  const benefit = {
    pace:
      gear === 1 && !matched
        ? 1.12
        : gear === 2 && matched
          ? 0.72
          : gear === 3 && bed === 3
            ? 1.2
            : 1,
    spread: gear === 1 && matched ? 3 : gear === 2 && !matched ? -1 : gear === 4 ? -1 : 0,
    size: gear === 3 && matched ? 5 : 0,
    quiet: gear === 4 && matched,
    bed,
    matched,
  };
  if (s.bait === 3 && wind) benefit.pace /= 1.2;
  if (s.pole === 3 && (tide === 'Rising' || tide === 'Falling')) benefit.spread += 3;
  return benefit;
}
export function recordSurvey(s, next, round, score, tide, weather) {
  const id = round.id;
  const bed = surveyZone(id);
  const zones = next.reserve.zones;
  const current = zones[s.site];
  const quiet = (round.quiet && score >= 50) || (s.bait === 3 && score >= 90);
  const pressure = quiet
    ? Math.min(current.pressure, s.reserve.zones[s.site]?.pressure ?? 0)
    : current.pressure;
  const key = 4 * s.site + bed;
  const log = s.reserve.surveys ?? {};
  const prior = log[key] ?? { count: 0, clear: 0, weather: [], tides: [] };
  const clean = pressure <= 2;
  const snapshot = {
    ...prior,
    fish: id,
    day: s.turn,
    rig: s.reserve.rig ?? 0,
    bait: s.bait,
    pole: s.pole,
    count: prior.count + 1,
    clear: prior.clear + Number(clean),
    weather: [...new Set([...prior.weather, weather])],
    tides: [...new Set([...prior.tides, tide])],
    gentle: !!prior.gentle || quiet,
    measured: !!prior.measured || (round.matched && score >= 80),
    protected:
      !!prior.protected || (clean && round.matched && score >= 80 && s.tended[s.site] >= 1),
  };
  return {
    ...next,
    reserve: {
      ...next.reserve,
      surveys: { ...log, [key]: snapshot },
      zones: { ...zones, [s.site]: { ...current, pressure } },
    },
  };
}
export function surveyBoard(s, site = s.site) {
  return banks[site].map(([name, word], bed) => {
    const report = s.reserve.surveys?.[4 * site + bed] ?? {};
    return {
      name,
      word,
      bed,
      report,
      rig: rigs[bed + 1],
      done: !!report.protected && report.tides.length >= 2,
    };
  });
}
export const completedBanks = (s) =>
  banks.flatMap((_, i) => surveyBoard(s, i)).filter((q) => q.done).length;
