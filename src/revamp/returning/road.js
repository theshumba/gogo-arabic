// A visit home is a memory, so the player never loses a spot on the road, a
// trial, a promise or a scheduled review. Only evidence in this save may be told.
import { WORDS } from '../../data/opening/learning.js';
import { MANUSCRIPT_PAGES } from '../story/manuscript.js';

export const breakLength = 6 * 60 * 60 * 1000;
export function readyForHome(opening, last, now) {
  return (
    Number.isSafeInteger(last) &&
    last > 0 &&
    now - last > breakLength &&
    opening?.trial?.status !== 'active' &&
    Boolean(opening?.facts?.errand)
  );
}
const week = 7 * 24 * 60 * 60 * 1000;
function recent(w) {
  return Math.max(
    w.taughtAt || 0,
    w.heardAt || 0,
    ...Object.values(w.modalities || {}).map((m) =>
      Math.max(m?.lastIndependentAt || 0, m?.lastSupportAt || 0)
    )
  );
}
function order(ids, seed) {
  // Small deterministic shuffle so the next tray is stable after a reload.
  const items = ids.slice();
  let n = seed >>> 0;
  for (let i = items.length - 1; i > 0; i--) {
    n = (Math.imul(n, 1664525) + 1013904223) >>> 0;
    const k = n % (i + 1);
    [items[i], items[k]] = [items[k], items[i]];
  }
  return items;
}
export function makeTray(o, seed = 1) {
  const times = Object.entries(o?.words || {})
    .filter(([id, w]) => WORDS[id] && w?.taughtAt)
    .map(([id, w]) => ({ id, stamp: recent(w) }))
    .sort((a, b) => a.stamp - b.stamp || a.id.localeCompare(b.id));
  const latest = times.at(-1);
  if (!latest) return [];
  const bread = times.find((t) => t.id === 'khubz') || times[0];
  const middle = times
    .filter((t) => t !== bread && t !== latest)
    .sort(
      (a, b) =>
        Math.abs(latest.stamp - 4 * week - a.stamp) - Math.abs(latest.stamp - 4 * week - b.stamp)
    )[0];
  const picks = [...new Set([bread, middle, latest, ...times].filter(Boolean))].slice(0, 3);
  return picks.map(({ id }, index) => {
    const arabic = new Set(),
      english = new Set(),
      icons = new Set();
    const other = order(
      times.map((t) => t.id),
      seed + index
    );
    // If this is a first visit, the two other items are gifts, not evidence of learning.
    const ids = [id, ...other, 'maa', 'khubz', 'tamr', 'zabib', 'bir', 'jarra']
      .filter((k) => {
        const w = WORDS[k];
        if (!w || arabic.has(w.ar) || english.has(w.en) || (w.icon && icons.has(w.icon)))
          return false;
        arabic.add(w.ar);
        english.add(w.en);
        if (w.icon) icons.add(w.icon);
        return true;
      })
      .slice(0, 3);
    return {
      id,
      choices: order(ids, seed + 13 * index),
      which:
        index === 0
          ? 'Your first morning'
          : index === picks.length - 1
            ? 'Last time'
            : 'Along the road',
    };
  });
}
const pageNotes = [
  'Nabil set the first page between the stones. The rest of the road was still folded inside it.',
  'Ilyas let the page go. It was the first time you left the Library carrying something that belonged to you.',
  'Tahir gave you the third page in a place where even the paper had a price.',
  'You stood in the seed library with Akram. The page came out between packets of next year’s crop.',
  'In the camp, Sufyan listened to your answers right through to the last one.',
  'You took a page over the pass. The cold had left a crease where your thumb held it.',
  'There was salt on the edges of the page you brought up from the coast.',
  'The eighth page fitted. There was still room on the back for an account of the way home.',
];
export function roadNotes(o) {
  const f = o?.facts || {},
    a = [];
  const add = (title, message, icon) => a.push({ title, message, icon });
  if (f.metMum)
    add('Mum', 'You answered her good morning. She sent you to Fatima for a warm loaf.', 'bread');
  if (f.openedKnot)
    add(
      'A loose thread',
      'Seven thin pages in the basket lining. Mum had gone as far as the sea.',
      'pages'
    );
  if (f.promisedLoaf)
    add(
      'The washing line',
      f.toldKhadija
        ? 'You told Khadija the loaf was safe.'
        : f.reservedLoaf
          ? 'The loaf is safe. Khadija is still waiting to hear.'
          : 'You promised Khadija you would ask for a second loaf.',
      'note'
    );
  if (f.cup)
    add('Fatima', 'You asked for water. Fatima put the cup straight into your hands.', 'water-bag');
  if (f.loafShared)
    add(
      'Hassan',
      'Hassan gave you the bigger half. Somebody had to go home and explain.',
      'portion'
    );
  else if (f.loafLayla) add('Layla', 'You took the bread along the road to Layla.', 'portion');
  else if (f.loafHome) add('The walk back', 'You brought the bread straight home.', 'bread');
  if (f.delivered)
    add(
      'Breakfast',
      f.cup
        ? 'The bread was still warm. Mum took the cup.'
        : 'You put the warm loaf down on the table.',
      'tray'
    );
  if (f.checkedBank)
    add(
      'A dry channel',
      'One end of the stream had nothing in it. The spray was coming from somewhere else.',
      'note'
    );
  if (f.springFlowing)
    add(
      'Khadija',
      'You lifted the stones behind the falls. The water ran all the way to her bank.',
      'water-bag'
    );
  if (f.guidedSami)
    add(
      'Sami',
      'You used the same word again, this time to give directions in the village.',
      'message'
    );
  if (f.roadOpen) add('The north road', 'Shaykh Tariq opened the way to the groves.', 'packet');
  for (const p of MANUSCRIPT_PAGES) if (f[p.fact]) add(p.short, pageNotes[p.n - 1], 'pages');
  if (f.boundManuscript)
    add(
      'Sakina',
      'The eight pages are a book now. You can carry it home in the basket.',
      'bound-book'
    );
  if (f.heardMumRoad)
    add(
      'Two journeys',
      'You listened to Mum tell her part. There was more in the lining than a piece of thread.',
      'story-book'
    );
  return a;
}
export function adilsSlip(o) {
  const f = o?.facts || {};
  const note = (mistake, question, key, ids, truth) => ({ mistake, question, key, ids, truth });
  if (f.guidedSami)
    return note(
      'Khadija found the water above the falls. I’m sure of it.',
      'Where did you lift the stones?',
      'khalf',
      ['fawq', 'taht', 'khalf'],
      'Behind the falls. Of course. You knew that word well enough to help Sami.'
    );
  if (f.cup)
    return note(
      'Then Fatima offered you a handful of dates.',
      'What did she hand you when you asked for the wrong thing?',
      'maa',
      ['khubz', 'maa', 'tamr'],
      'Water. I remember the cup now.'
    );
  if (f.errand)
    return note(
      'There was a message about a jar of honey.',
      'What did Mum ask you to bring back?',
      'khubz',
      ['asal', 'maa', 'khubz'],
      'Bread. I must have been thinking of somebody else’s breakfast.'
    );
  return null;
}
