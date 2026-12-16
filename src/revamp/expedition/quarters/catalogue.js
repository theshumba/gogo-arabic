// Full offline atlas. Do not import the player save, browser or renderer here.
// Source CSV columns remain in the same order as the original export.
import {
  atlasRows,
  stringify,
  travel,
  worlds,
  sites,
  weatherAt,
  network,
  cooldownDays,
  travelDays,
  arrivalSupplies,
  chart,
} from '../routes.js';
import { WORDS } from '../../../data/opening/learning.js';
import { lines } from '../routes/legs.js';
import { memories } from './memories.js';
import { tileRules, ruleFor } from './local.js';
import { parcel } from './plan.js';
import { callSheet, laneNames } from './care.js';
import { crossings } from '../country.js';
import { ports } from '../ports/places.js';
import { streetNames } from '../rounds/lane.js';

function services(w) {
  const allowed = network(w);
  return travel
    .filter((_, i) => allowed[i])
    .map(([name]) => name)
    .join(' | ');
}
export const tables = ['worlds', 'biomes', 'routes'];
export function tableRows(kind) {
  if (kind === 'routes')
    return [
      [
        'Mode',
        'Base fares',
        'Days',
        'Arrival provisions / 6',
        'Restriction on destination',
        'Cooldown after arrival (days)',
        'Worlds with possible service',
        'Availability check',
        'Departure label',
        'Transliteration',
        'Meaning',
        'Piloted challenge',
        'Controls',
        'How the service moves',
      ],
      ...travel.map(([name, fare, rule], i) => [
        name,
        fare,
        travelDays(i),
        arrivalSupplies(i),
        rule,
        i === 7 ? cooldownDays : 0,
        worlds.filter((w) => network(w)[i]).length,
        i === 5
          ? 'Destination weather at departure must be Clear'
          : i === 7
            ? 'Visit the exact site before using this service'
            : i === 8
              ? 'Build once from six samples, including earlier saves'
              : 'Destination geography and fare balance',
        WORDS[lines[i][0]].ar,
        WORDS[lines[i][0]].tr,
        WORDS[lines[i][0]].en,
        lines[i][2],
        lines[i].slice(4, 7).join(' | '),
        lines[i][7],
      ]),
    ];
  if (!tables.includes(kind)) throw Error('Unknown expedition table');
  const [columns, ...rows] = atlasRows(kind);
  if (kind === 'worlds') {
    const headings = [
      'World ID',
      'Supercluster ID',
      'Terrain family',
      'Local hazard',
      'Possible weather',
      'Ambient palette (design)',
      'World colours',
      'Port',
      'Local quarter',
      'Keeper',
      'Wall motif (word ID)',
      'Wall Arabic',
      'Transliteration',
      'Meaning',
      'Tile rule',
      'Street addresses (x y)',
      'Local crossing',
      'Other working stops',
      'Biomes',
      'Site keys',
      'Transport network before conditions',
      'Source of variation',
    ];
    return [
      [...columns, ...headings],
      ...worlds.map((w, i) => {
        const m = memories[i];
        return [
          ...rows[i],
          w.id,
          w.c,
          w.type,
          w.hazardName,
          ['Clear', ...w.weather].join(' | '),
          w.ambience,
          w.palette.join(' '),
          ports[w.c].name,
          m.name,
          m.host,
          m.word,
          WORDS[m.word].ar,
          WORDS[m.word].tr,
          WORDS[m.word].en,
          tileRules[ruleFor(w)],
          parcel(w)
            .pins.map((p) => p.name + ' (' + p.x + ' ' + p.y + ')')
            .join(' | '),
          crossings[w.c][1],
          streetNames(w.c).join(' | '),
          w.sites.length,
          w.sites.map((s) => 'site-' + s.id).join(' | '),
          services(w),
          'Written region, quarter memory and response. Seeded attributes, lanes and placements.',
        ];
      }),
    ];
  }
  const headings = [
    'Site key',
    'Site seed',
    'Variant / 20',
    'World ID',
    'World seed',
    'Supercluster',
    'Family',
    'Min C',
    'Max C',
    'Peak season',
    'Hazard / 5',
    'Survey focus',
    'Care project',
    'Care supply',
    'Supply label',
    'Supply transliteration',
    'First delivery stop',
    'Last delivery stop',
    'Route marks',
    'Field crossing',
    'Chart orders',
    'Day one weather',
    'Day one temperature C',
    'Day one humidity %',
    'Day one event',
    'Quarter',
    'Possible modes',
  ];
  return [
    [...columns, ...headings],
    ...sites.map((s, i) => {
      const w = worlds[s.world],
        q = callSheet(w, s),
        day = weatherAt(w, s, 0);
      return [
        ...rows[i],
        'site-' + s.id,
        s.seed,
        s.v + 1,
        w.id,
        w.seed,
        w.cluster,
        w.type,
        s.low,
        s.high,
        s.season,
        w.hazard,
        w.activity,
        q.task,
        q.item,
        WORDS[q.word].ar,
        WORDS[q.word].tr,
        laneNames[q.from - 5],
        laneNames[q.to - 5],
        2 + (s.v % 2),
        crossings[w.c][1],
        chart(s)
          .map((p) => p.kind + ' / ' + p.title)
          .join(' | '),
        day.weather,
        day.temperature,
        day.humidity,
        day.event,
        memories[w.id].name,
        services(w),
      ];
    }),
  ];
}
export function masterTable(kind) {
  return stringify(tableRows(kind));
}
