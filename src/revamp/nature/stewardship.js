import { maps } from './grounds.js';
import { cups } from './contests.js';
import { gear } from './field.js';
import { insectRoute } from './insects.js';
import { changeZone, environment, wildlife, zone } from './wildlife.js';

// Local stories use the same records as the guide. A photograph can be replaced
// or a garden harvested freely once the keeper has signed off on the work.
export const letters = [
  {
    name: 'A quiet corner',
    ask: 'The reeds were pulled out last winter. I want to show the village what comes back when we leave a little cover.',
    end: 'The children spot a frog in your picture. In the morning they come back to watch the water themselves.',
    word: 'maa',
  },
  {
    name: 'The empty flower box',
    ask: 'Travellers remember the bright pier. I miss the small visitors we used to see on the flowers.',
    end: 'Two gardeners bring a cutting each. By evening three more window boxes are up on the pier.',
    word: 'zahra',
  },
  {
    name: 'Out of the heat',
    ask: 'Shade is scarce. Help me mark a short route to the water and put the camel on the trail.',
    end: 'The herders follow your markers across the sand. Everyone reaches the well before the midday heat.',
    word: 'masar',
  },
  {
    name: 'The visitor book',
    ask: 'The ferry captain wants a page on the animals below the buoys. Visitors keep asking what they saw from the deck.',
    end: 'The captain reads your page aloud. Passengers gather along the rail to look for the shapes below.',
    word: 'samaka',
  },
  {
    name: 'A place to surface',
    ask: 'The pool is filling with litter. Clear it after an outing and grow a border along the steps.',
    end: 'For the first time in weeks the keeper can see the bottom step through the water.',
    word: 'himaya',
  },
  {
    name: 'A farewell picnic',
    ask: 'Our last crossing of the season needs a champion and a little something fresh from the garden.',
    end: 'The last boat waits for you. The keeper packs a sprig of mint beside the cup and brings it aboard.',
    word: 'hadiqa',
  },
];
export const signedCount = (s) => maps.filter((_, i) => s.reserve.zones[i]?.signed).length;

export function letter(s) {
  const i = s.site,
    z = zone(s);
  const make = (title, value, goal, action, route) => ({
    title,
    value,
    goal,
    action,
    route,
    done: value >= goal,
  });
  const localFish = Object.keys(s.guide).filter((id) => gear(Number(id)).site === i);
  const localBugs = s.bugs.filter((id) => insectRoute(id).site === i);
  const tasks = [
    [
      make('Plant three beds of reeds', s.tended[i], 3, 'Plant reeds', 'Garden'),
      make(
        'Keep a photograph of the frog',
        Number(s.reserve.photos.some((p) => p.guest === 'frog')),
        1,
        'Find frog',
        'frog'
      ),
    ],
    [
      make(
        'Grow four kinds of flowers together',
        Number(s.reserve.gardenAwards.includes(i)),
        1,
        'Tend beds',
        'Garden'
      ),
      make('Record different pier insects', localBugs.length, 3, 'Find insects on shore', 'Shore'),
    ],
    [
      make('Finish the survey race', Number(!!s.reserve.runs[i]), 1, 'Start survey race', 'Race'),
      make(
        'Build a bond with the camel',
        s.reserve.helpers.camel?.bond ?? 0,
        4,
        'Visit Sanctuary',
        'Sanctuary'
      ),
    ],
    [
      make('Record fish at the buoys', localFish.length, 5, 'Cast a net', 'Shore'),
      make(
        'Earn a local trophy size',
        localFish.filter((id) => s.guide[id].trophy).length,
        1,
        'Aim for the centre',
        'Shore'
      ),
    ],
    [
      make(
        'Clear litter after an outing',
        z.cleaned,
        1,
        z.pressure ? 'Clear bank' : 'Take an outing',
        z.pressure ? 'Garden' : 'Shore'
      ),
      make('Bring habitat quality to ten', environment(s).health, 10, 'Tend beds', 'Garden'),
    ],
    [
      make(
        'Win the Ferry final',
        s.reserve.cups[i] ?? 0,
        cups[i].target,
        'Enter the league',
        'Shore'
      ),
      make('Harvest two beds', z.harvest, 2, 'Tend beds', 'Garden'),
    ],
  ];
  const steps = [
    ...maps[i].guests.map((id) =>
      make(
        'Record the ' + id,
        Number(!!s.reserve.book[id]),
        1,
        'Track ' + wildlife[id].name.toLowerCase(),
        id
      )
    ),
    ...tasks[i],
  ];
  const next = steps.find((row) => !row.done);
  return { ...letters[i], steps, next, ready: !next, signed: !!z.signed, total: signedCount(s) };
}
export function deliver(s) {
  const current = letter(s);
  if (!current.ready || current.signed || zone(s).lap || s.reserve.cup) return s;
  return changeZone(s, { signed: true, localOutings: 0 });
}
