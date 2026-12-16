// Each play is named for a detail in the captain's notebook. The goals and
// rewards use a reversible pairing. Every pair belongs to a different runner.
import { athletes } from '../athletes.js';
import { siteAt, gameLength, camps, cols, rowOf } from '../court.js';
import { income } from './circuit.js';

const titles = {
  Baker:
    'First tray|Flour turn|Shared breakfast|Chalk wall|Warm roll|Wind check|Oven timer|Bread stamp|Shift change|Shelf score|Team sheet|Cart wheel|Shutters up|Extra tray|Back gate|Flatbread press|Single step|Old mill|Sesame trail|Sunrise shift',
  Gardener:
    'Halfway knot|Seedling line|Tree shade|Green screen|Bare square|Split channel|Fresh cutting|Twenty labels|Dry path|Mint pot|Three greens|Worn step|Early bulbs|Water crew|Bean canopy|Seed box|Outside turn|Seed packet|Rain gauge|Pumpkin bend',
  Beekeeper:
    'Honey crate|Wax seal|Early orchard|Ribbon jar|Shade screen|Late blossom|Twin tins|Signed lid|Yellow posts|Market basket|Six sides|Even strides|Hive stands|Orchard gate|Kit scales|Harvest turn|Brass lid|Spare spoon|Open flower|Final jar',
  Dyer: 'Silver strip|Rain ribbons|Marked step|Weather board|Dawn sash|Linen edge|Sample relay|Double gold|Water line|Eastern step|Blue border|Drying line|Train ticket|Colour tabs|Practice finish|Orange streak|Last strip|Tower shade|White sleeve|Four stamps',
  Courier:
    'Hand delivery|Two bridges|Second pocket|Away grounds|Old address|Next ferry|East gate|Shoebox map|Blue ink|Small label|Captain’s note|Folded map|Spare laces|Ferry pass|Margin sketch|School signs|Clock shortcut|Third invitation|Dry cloth|Return trip',
  Potter:
    'Five cups|Floor curve|Season tiles|Small pitch|Cooling rack|Blue bowl|Inside turn|Two handles|Prize mark|Crooked tile|Rain glaze|Worn groove|Morning train|School shelf|Tile return|Roof crest|Flour sack|Pottery steps|Key dish|Uneven row',
  'Tea seller':
    'Evening stall|Tray score|Morning crowd|Hidden saucer|Two stools|Button tin|Queue shift|Winter bench|Level tray|Halfway cups|Reserve crew|Teapot flag|Corner table|Rain break|Away cups|Steam trail|Quick change|Dry slips|Blue knot|Last cup',
  Weaver:
    'Borrowed loom|Thread count|Winter runner|Practice square|Twin strips|Shuttle turn|Wide banner|Spare wool|Blue squares|Three stitches|Measuring cord|Bench mat|Pocket flags|Workshop visit|Snapped thread|Colour loop|Narrow floor|Folded pattern|Heavy cloth|Green thread',
  Bookbinder:
    'Map cover|Entry pass|Loose page|Ruler pocket|Flat register|Captain’s line|Home log|Ink blot|Worn folds|Notebook pass|Red route|Paper flags|New page|Spare press|Winter sketch|Green leather|Map shelf|Wind log|Album space|Short report',
  Carpenter:
    'Old plank|Folding table|Kit handle|Pencil line|Timber pace|Timber marks|Sash pegs|Shallow tray|Footbridge|Model stand|West entrance|Folding seat|Fast delivery|Measuring rod|Box address|Wooden counter|Second rail|Training frame|Badge drawer|Carved tower',
};
const goals = [
  ['Spend eight beats in rings', 8],
  ['Sprint for four steps', 4],
  ['Use two different skills', 2],
  ['Spend five beats at North', 5],
  ['Visit two different rings', 2],
  ['Collect supplies twice', 2],
  ['Move sixteen steps', 16],
  ['Spend five beats at South', 5],
  ['Use skill two twice', 2],
  ['Pick up a signal on foot or by reading', 1],
  ['Light a beacon with your side', 1],
  ['Spend five beats at Crossing', 5],
  ['Cross from one half to the other', 1],
  ['Run through a spring', 1],
  ['Spend six beats on a highlighted ring', 6],
  ['Call your third skill', 1],
  ['Run through a market', 1],
  ['Visit a ring during a sprint', 1],
  ['Hold the same ring for seven beats', 7],
  ['Move between two different lanes', 1],
];
// Durations start after the earning step and before the next decision.
const effects = [
  ['Your side gains four strength for four beats.', { power: 4, duration: 4 }],
  ['Recover three stamina and start a four-beat sprint.', { boost: 3, sprint: 4 }],
  ['Refresh your second skill and restore two stamina.', { reset: 1, boost: 2 }],
  ['Your side sprints for three beats.', { sprint: 3 }],
  [
    'Add ten strength for four beats and recover one stamina.',
    { power: 10, duration: 4, boost: 1 },
  ],
  ['Everyone on your side recovers two stamina.', { boost: 2 }],
  ['Cut all your cooldowns by six beats.', { trim: 6 }],
  ['Add six strength for seven beats.', { power: 6, duration: 7 }],
  [
    'Refresh your first skill and add five strength for four beats.',
    { reset: 0, power: 5, duration: 4 },
  ],
  ['Add ten supply tokens and recover two stamina.', { tokens: 10, boost: 2 }],
];
const books = Object.entries(titles).map(([job, title]) => [job, title.split('|')]);
const count = books.map(() => 0);
export const plays = athletes.map((a) => {
  const job = books.findIndex(([k]) => k === a.job);
  const issue = count[job]++;
  const goal = (issue + job * 3) % 20;
  const gift = (job + goal * 3) % 10;
  return {
    title: books[job][1][issue],
    goal,
    gift,
    hint: goals[goal][0],
    need: goals[goal][1],
    detail: effects[gift][0],
  };
});
export const half = gameLength / 2;
export function startPlays(p) {
  Object.assign(p, {
    stars: 0,
    lanesSeen: 0,
    skillSet: 0,
    playHalf: 0,
    progress: 0,
    wonHalf: -1,
    skillPlayed: null,
    runOfPlay: 0,
    station: -1,
    prevSite: -1,
    visits: 0,
  });
}
export function preparePlays(g, p) {
  p.skillPlayed = null;
  if (g.tick === half && p.playHalf === 0) {
    p.playHalf = 1;
    p.progress = 0;
    p.runOfPlay = 0;
    p.station = -1;
    p.prevSite = -1;
    p.visits = 0;
  }
}
const countBits = (value) =>
  (value & 1) + ((value >> 1) & 1) + ((value >> 2) & 1) + ((value >> 3) & 1);
export function checkPlay(g, p, old, fill, announce) {
  if (!g.meet) return;
  const beat = g.tick + 1,
    site = siteAt(p.pos);
  if (site !== -1) p.lanesSeen |= 1 << site;
  if (p.skillPlayed != null) p.skillSet |= 1 << p.skillPlayed;
  if (p.slot !== 0 || p.wonHalf === p.playHalf) return;
  const play = plays[p.id];
  const cells = p.via == null ? [p.pos] : [p.via, p.pos];
  const walked = p.moves - old.moves;
  if (site !== -1) p.runOfPlay = site === p.station ? p.runOfPlay + 1 : 1;
  else p.runOfPlay = 0;
  p.station = site;
  switch (play.goal) {
    case 0:
      p.progress += Number(site !== -1);
      break;
    case 1:
      if (p.sprinted) p.progress += walked;
      break;
    case 2:
      if (p.skillPlayed != null) p.visits |= 1 << p.skillPlayed;
      p.progress = countBits(p.visits);
      break;
    case 3:
      p.progress += Number(site === 0);
      break;
    case 4:
      if (site !== -1) p.visits |= 1 << site;
      p.progress = countBits(p.visits);
      break;
    case 5:
      p.progress += p.stops - old.stops;
      break;
    case 6:
      p.progress += walked;
      break;
    case 7:
      p.progress += Number(site === 2);
      break;
    case 8:
      p.progress += Number(p.skillPlayed === 1);
      break;
    case 9:
      p.progress += p.signals - old.signals;
      break;
    case 10:
      p.progress += p.captures - old.captures;
      break;
    case 11:
      p.progress += Number(site === 1);
      break;
    case 12: {
      const side = p.pos % cols < 12 ? 0 : p.pos % cols > 12 ? 1 : -1;
      if (side !== -1) {
        if (p.prevSite !== -1 && p.prevSite !== side) p.progress++;
        p.prevSite = side;
      }
      break;
    }
    case 13:
    case 16:
      if (
        walked &&
        camps.some(
          (c) => c.type === (play.goal === 13 ? 'spring' : 'market') && cells.includes(c.cell)
        )
      )
        p.progress++;
      break;
    case 14:
      p.progress += Number(site === g.hot);
      break;
    case 15:
      p.progress += Number(p.skillPlayed === 2);
      break;
    case 17:
      p.progress += Number(p.sprinted && site !== -1);
      break;
    case 18:
      p.progress = p.runOfPlay;
      break;
    case 19: {
      const lane = Math.min(2, Math.floor((rowOf(p.pos) - 1) / 4));
      if (p.prevSite !== -1 && lane !== p.prevSite) p.progress++;
      p.prevSite = lane;
      break;
    }
  }
  if (p.progress < play.need) return;
  p.progress = play.need;
  p.stars++;
  p.wonHalf = p.playHalf;
  const fx = effects[play.gift][1];
  const team = [0, 3, 5].includes(play.gift);
  for (const q of g.people) {
    if (team ? q.team !== p.team : q !== p) continue;
    if (fx.boost) fill(q, fx.boost);
    if (fx.power) {
      q.power = Math.max(q.power, fx.power);
      q.boost = Math.max(q.boost, fx.duration);
    }
    if (fx.sprint) q.sprint = Math.max(q.sprint, fx.sprint);
    if (fx.reset != null) q.cd[fx.reset] = 0;
    if (fx.trim) q.cd = q.cd.map((v) => Math.max(0, v - fx.trim));
    if (fx.tokens) income(q, 'skills', fx.tokens);
    q.flash = 4;
  }
  g.meet.history = [
    ...g.meet.history,
    { at: beat, team: p.team, id: p.id, label: play.title, points: 0 },
  ];
  announce(g, athletes[p.id].name + ' · ' + play.title, 'signature');
}
