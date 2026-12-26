import { editions } from './editions.js';
import { editions as sixth } from './sixth/index.js';
import { editions as seventh } from './seventh/index.js';
import { books, parseBooks, places, sittingCounts } from './catalogue.js';
import { validBook } from './progress.js';

export function cardFor([heading, wordCount, shortEdition, load]) {
  const [id, place, title, ar, reader, picture, invitation] = heading.split('|');
  const isCircle = id.startsWith('CIR-');
  const grade = isCircle ? 0 : Number(id[4]);
  const region = places.indexOf(place);
  if (!validBook(id) || region < 0 || !invitation || typeof load !== 'function')
    throw Error('Reader card ' + id);
  return {
    id,
    place,
    title,
    ar,
    reader,
    picture,
    invitation,
    isCircle,
    grade,
    region,
    find: !isCircle && Number(id.slice(-2)) > 16,
    wordCount,
    shortEdition,
    load,
    heading,
  };
}
export const titles = [...books, ...[...editions, ...sixth, ...seventh].map(cardFor)];
export const titleById = new Map(titles.map((t) => [t.id, t]));
const cache = new WeakMap();
export async function openVolume(t) {
  if (!t?.load) return t;
  if (cache.has(t)) return cache.get(t);
  const {
    default: text,
    replies,
    rehearsals,
    paintLeaves,
    sources,
    inspectLeaf,
    moments,
  } = await t.load();
  const source = text.trim();
  if (source.split('\n')[0] !== t.heading) throw Error('Wrong volume ' + t.id);
  const entries = parseBooks(source);
  const ready = entries[0];
  if (
    entries.length !== 1 ||
    ready.wordCount !== t.wordCount ||
    ready.shortEdition !== t.shortEdition ||
    !!ready.find !== t.find ||
    ready.chapters.length !== sittingCounts[t.grade]
  )
    throw Error('Wrong edition ' + t.id);
  if (replies) ready.replies = replies;
  if (rehearsals) ready.rehearsals = rehearsals;
  if (paintLeaves) ready.paintLeaves = paintLeaves;
  if (inspectLeaf) ready.inspectLeaf = inspectLeaf;
  if (moments) ready.moments = moments;
  if (sources) ready.sources = sources;
  cache.set(t, ready);
  return ready;
}
