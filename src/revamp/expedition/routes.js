import { reached, stocked } from './baskets/ledger.js';
import { air } from './rounds/climate.js';
import { bonus } from '../progress/trades.js';
import { orders } from './dispatches.js';
import { clusters, families } from './regions.js';

export const saveKey = 'gogo-revamp:expeditions-v1';
const epithets =
  'Amber|Woven|Hidden|Verdant|High|Split|Quiet|Distant|Blue|Gilded|Western|Bright|Honey|Little|Silver|Ivory|Lower|Clouded|Old|Eastern|Winter|Northern|Copper|Long|Twin'.split(
    '|'
  );
const names = 'Vale|Canopy|Haven|Crown|Tide|Beacon|Harvest|Vault|Spire|Arcade|Port|Orbit'.split(
  '|'
);
const sizes = ['micro', 'small', 'medium', 'large', 'colossal'];
const variants =
  'Dawn|West|Windward|Glass|Cloud|Upper|Amber|Hidden|Echo|Far|Silver|Night|East|Lower|Twin|Copper|Rain|Long|Quiet|New'.split(
    '|'
  );
export const seasons = ['Spring', 'Summer', 'Autumn', 'Winter'];
export const travel = [
  ['Caravan', 0, 'Always available'],
  ['Ground mount', 1, 'Woodland, farm or desert'],
  ['Sea vessel', 1, 'Marine or wet forest'],
  ['Rail', 1, 'Cities, industry or tunnels'],
  ['Glider', 1, 'Gravity below one g'],
  ['Airship', 2, 'Any clear sky'],
  ['Orbital elevator', 1, 'Orbital or industrial'],
  ['Jump gate', 2, 'Previously visited sites'],
  ['Your ship', 0, 'Build with six samples'],
];
export const kinds = ['Outpost', 'Ruins', 'Lookout', 'Spring', 'Vault'];
const tasks = [
  [
    'Letter for the outpost',
    'The rider has left the mail at the quay. Which parcel should travel on?',
    ['risala', 'kitab', 'khubz'],
  ],
  [
    'The broken arch',
    'An old plan shows a doorway in this wall. Read the label for door.',
    ['bab', 'bayt', 'bir'],
  ],
  [
    'A chart at night',
    'The observer recorded a star. Which word goes on the chart?',
    ['najm', 'qamar', 'shams'],
  ],
  [
    'Supply stop',
    'A traveller needs drinking water. Pick the right crate.',
    ['maa', 'khubz', 'tamr'],
  ],
  [
    'The missing ledger',
    'A book belongs in the archive. Which label means book?',
    ['kitab', 'qalam', 'waraqa'],
  ],
  [
    'An evening departure',
    'The route is safer after dark. Which sign says night?',
    ['layl', 'shams', 'yawm'],
  ],
  [
    'Track in the dust',
    'A guide left a note under a stone. Find the word for below.',
    ['taht', 'khalf', 'fawq'],
  ],
  [
    'Opening the channel',
    'The garden needs water on the left. Which direction is left?',
    ['yasar', 'yamin', 'khalf'],
  ],
  [
    'Rain register',
    'The roof collected rain. Choose the entry for rain.',
    ['matar', 'rih', 'sahab'],
  ],
  [
    'Provisions',
    'The kitchen has run out of bread. Which order goes to the baker?',
    ['khubz', 'maa', 'zabib'],
  ],
];
export const mix = (s) => {
  s = Math.imul(s ^ (s >>> 16), 0x7feb352d);
  s = Math.imul(s ^ (s >>> 15), 0x846ca68b);
  return (s ^ (s >>> 16)) >>> 0;
};
export const worlds = clusters.flatMap(
  ([cluster, climate, weather, ambience, palette, faction], c) => {
    const belt = families[c];
    return Array.from({ length: 25 }, (_, i) => {
      const id = c * 25 + i,
        seed = mix(27011 + id),
        size = seed % 5,
        order = i % belt.length;
      const f = belt[order];
      const world = {
        id,
        c,
        cluster,
        climate,
        faction,
        seed,
        ambience,
        weather: weather.split('|'),
        palette: palette.split(' ').map((hex) => '#' + hex),
        name: id === 50 ? 'The White Road' : epithets[i] + ' ' + names[c],
        scale: sizes[size],
        gravity: (35 + (mix(seed) % 153)) / 100,
        day: 9 + (mix(seed + 1) % 45),
        hazard: 1 + (mix(seed + 2) % 5),
        population: (15 + (mix(seed + 3) % 900)) * 10 ** size,
        ...f,
      };
      const visits = Math.ceil((25 - order) / belt.length);
      const sites = [];
      for (let v = Math.floor(i / belt.length); v < 20; v += visits) {
        const n = mix(seed + v),
          discount = v % 5,
          variation = Math.floor(v / 5);
        const bonus = [
          'A free rest at the outpost',
          'Ruins yield extra samples',
          'A lookout earns one extra fare',
          'Visiting the spring restores two provisions',
          'The vault returns two extra samples',
        ][discount];
        const season = ['Spring', 'Summer', 'Autumn', 'Winter'][variation];
        sites.push({
          id: id + '.' + v,
          world: id,
          v,
          name: variants[v] + ' ' + f.type.replace(/\b\w/g, (ch) => ch.toUpperCase()),
          seed: n,
          low: f.low + (n % Math.min(4, Math.floor((f.high - f.low) / 2))),
          high: f.high - (mix(n) % Math.min(4, Math.floor((f.high - f.low) / 2))),
          humidity: Math.min(100, Math.max(0, f.humidity + (mix(n + 1) % 13) - 6)),
          bonus: discount,
          season,
          mechanic:
            bonus + '. ' + season + ' surveys of ' + f.resource + ' yield one extra sample.',
        });
      }
      return { ...world, sites };
    });
  }
);
export const sites = worlds.flatMap((w) => w.sites);
const byId = new Map(sites.map((s) => [s.id, s]));
export const siteFor = (id) => byId.get(id) || sites[0];
export const weatherAt = (w, s, turn) => {
  const season = seasons[Math.floor(turn / 6) % 4],
    value = mix(s.seed + turn) % 10;
  const weather = value < 5 ? 'Clear' : w.weather[(value + turn) % 4];
  const { temperature, humidity } = air(s, turn, weather);
  const event =
    weather === 'Clear'
      ? 'Open trails'
      : weather === 'Fog' || weather === 'Spore cloud'
        ? 'Obscured landmarks'
        : weather === 'Meteor shower'
          ? 'Rare mineral fall'
          : 'Heavy going';
  return { season, weather, temperature, humidity, event };
};
export function chart(s) {
  const positions = [
    [3, 3],
    [9, 2],
    [15, 4],
    [6, 8],
    [14, 8],
  ];
  return positions.map(([x, y], i) => {
    const m = mix(s.seed + i),
      t = i + 5 * (m % 2);
    // Keep Amber Vale’s opening chart intact. The other charts rotate
    // independently through each landmark’s orders, one per site.
    const deck = orders[i],
      ordinal = worlds[s.world].sites.findIndex((entry) => entry.id === s.id);
    const card =
      s.id === '0.0'
        ? tasks[t]
        : s.id === '1.0'
          ? tasks[i + 5 * (1 - (mix(sites[0].seed + i) % 2))]
          : deck[(mix(worlds[s.world].seed + 43 * i) + Math.max(0, ordinal)) % deck.length];
    const [title, question, answers] = card,
      right = answers[0],
      options = answers.slice();
    options.sort((a, b) => mix(m + answers.indexOf(a)) - mix(m + answers.indexOf(b)));
    return {
      x: x + (m % 3) - 1,
      y: y + (mix(m) % 3) - 1,
      kind: kinds[i],
      i,
      title,
      question,
      options,
      right,
    };
  });
}
export function initial() {
  return {
    site: sites[0].id,
    turn: 0,
    fares: 4,
    samples: 0,
    ship: false,
    lastJump: -3,
    done: {},
    visited: { [sites[0].id]: true },
    position: -1,
    health: {},
    supplies: 6,
  };
}
export function loadState() {
  try {
    const parsed = JSON.parse(localStorage.getItem(saveKey));
    if (
      byId.has(parsed?.site) &&
      parsed.done &&
      parsed.visited &&
      parsed.health &&
      Number.isInteger(parsed.turn) &&
      [-1, 0, 1, 2, 3, 4].includes(parsed.position)
    )
      return parsed;
  } catch {
    /* Play without storage. */
  }
  return initial();
}
export const cooldownDays = 2;
export const travelDays = (mode) => (mode === 0 ? 2 : 1);
export const arrivalSupplies = (mode, st, world) =>
  mode === 0 && !(st && world && stocked(st, world.c)) ? 4 : 6;
export function network(w) {
  return [
    true,
    [0, 2, 6].includes(w.c),
    [1, 4].includes(w.c),
    [7, 9, 10].includes(w.c),
    w.gravity < 1,
    true,
    [10, 11].includes(w.c),
    true,
    true,
  ];
}
export function transit(st, dest, index, perks) {
  const w = worlds[dest.world],
    { weather } = weatherAt(w, dest, st.turn);
  const opts = network(w);
  opts[5] = weather === 'Clear';
  opts[7] = st.visited[dest.id] && st.turn - st.lastJump >= cooldownDays;
  opts[8] = st.ship;
  const [name, standard, rule] = travel[index];
  const cost = Math.max(0, standard - bonus(perks?.travelDiscount) - Number(reached(st, w)));
  const why = !opts[index]
    ? index === 7 && st.visited[dest.id]
      ? 'Gate recharges on day ' +
        (st.lastJump + cooldownDays + 1) +
        '. Rest, survey or take another route.'
      : rule
    : cost > st.fares
      ? 'Need more fares'
      : null;
  return { why, cost, name };
}
export const surveyed = (st, s) => st.done[s.id] || 0;
export const countMarks = (mask) => mask.toString(2).replaceAll('0', '').length;
export const totalMarks = (st) => Object.values(st.done).reduce((n, x) => n + countMarks(x), 0);
export function effort(st, pin, perks) {
  const site = siteFor(st.site);
  if (site.bonus === 0 && pin.i === 0) return 0;
  const w = worlds[site.world],
    { event } = weatherAt(w, site, st.turn);
  return (
    1 +
    Math.max(
      0,
      Number(event === 'Heavy going') +
        Number(w.hazard >= 4 && pin.i === 4) -
        bonus(perks?.surveyRange)
    )
  );
}
export function move(st, action, perks) {
  const current = siteFor(st.site),
    w = worlds[current.world],
    mask = surveyed(st, current);
  const ecology = st.health[w.id] ?? 3;
  const { season, event } = weatherAt(w, current, st.turn);
  if (action.type === 'rest')
    return {
      ...st,
      turn: st.turn + 1,
      supplies: 6,
      health: { ...st.health, [w.id]: Math.min(5, ecology + 1) },
    };
  if (action.type === 'build' && !st.ship && st.samples >= 6)
    return { ...st, ship: true, samples: st.samples - 6 };
  if (action.type === 'travel') {
    const dest = byId.get(action.site);
    if (!dest || dest.id === st.site || !Number.isInteger(action.mode) || !travel[action.mode])
      return st;
    const { why, cost } = transit(st, dest, action.mode, perks);
    if (why) return st;
    return {
      ...st,
      fares: st.fares - cost,
      mountLegs:
        (Number.isSafeInteger(st.mountLegs) ? st.mountLegs : 0) + Number(action.mode === 1),
      turn: st.turn + travelDays(action.mode),
      site: dest.id,
      visited: { ...st.visited, [dest.id]: true },
      lastJump: action.mode === 7 ? st.turn + 1 : st.lastJump,
      position: -1,
      supplies: arrivalSupplies(action.mode, st, worlds[dest.world]),
    };
  }
  if (action.type === 'survey') {
    const pin = chart(current)[action.index];
    if (
      !pin ||
      action.answer !== pin.right ||
      mask & (1 << pin.i) ||
      (pin.i === 4 && countMarks(mask) < 3)
    )
      return st;
    const cost = effort(st, pin, perks);
    if (cost > st.supplies) return st;
    const extra = current.bonus === pin.i;
    const harvest = action.collect && ecology > 1;
    const yieldCount = harvest
      ? 1 +
        Number(season === current.season) +
        Number(event === 'Rare mineral fall') +
        (extra && pin.i === 1 ? 1 : extra && pin.i === 4 ? 2 : 0)
      : 0;
    return {
      ...st,
      position: pin.i,
      turn: st.turn + 1,
      samples: st.samples + yieldCount,
      fares: st.fares + (harvest ? 0 : 1) + Number(extra && pin.i === 2),
      supplies: Math.min(
        6,
        st.supplies - cost + (pin.i === 0 && extra ? 6 : pin.i === 3 && extra ? 2 : 0)
      ),
      health: { ...st.health, [w.id]: harvest ? ecology - 1 : Math.min(5, ecology + 1) },
      done: { ...st.done, [current.id]: mask | (1 << pin.i) },
    };
  }
  return st;
}
export function atlasRows(kind) {
  const bio = kind === 'biomes';
  const columns = bio
    ? [
        'Biome',
        'Parent world type',
        'Temperature C',
        'Humidity %',
        'Terrain',
        'Flora',
        'Fauna',
        'Hazards',
        'Resources',
        'Weather',
        'Ambient sound palette',
        'Color palette',
        'Music mood',
        'Unique mechanics',
        'World',
        'Site ID',
      ]
    : [
        'World',
        'Cluster',
        'Size',
        'Gravity g',
        'Day hours',
        'Climate',
        'Hazard / 5',
        'Population',
        'Dominant faction',
        'Signature resource',
        'Signature creature',
        'Signature activity',
        'Seed',
      ];
  const rows = bio
    ? sites.map((s) => {
        const w = worlds[s.world];
        return [
          s.name,
          w.climate,
          s.low + ' to ' + s.high,
          s.humidity,
          w.type,
          w.flora,
          w.fauna,
          w.hazard + ' / 5, ' + w.hazardName,
          w.resource,
          ['Clear', ...w.weather].join(', '),
          w.ambience,
          w.palette.join(' '),
          'No music',
          s.mechanic,
          w.name,
          s.id,
        ];
      })
    : worlds.map((w) => [
        w.name,
        w.cluster,
        w.scale,
        w.gravity,
        w.day,
        w.climate,
        w.hazard,
        w.population,
        w.faction,
        w.resource,
        w.fauna,
        w.activity,
        w.seed,
      ]);
  return [columns, ...rows];
}
export function csv(kind) {
  return stringify(atlasRows(kind));
}
export function stringify(rows) {
  return rows
    .map((row) => row.map((x) => '"' + String(x).replaceAll('"', '""') + '"').join(','))
    .join('\r\n');
}
