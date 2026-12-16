const key = 'gogo-revamp:placement-v1';
export const modes = ['read', 'listen', 'write', 'speak'];
export const skills = {
  read: ['Reading', 'Still learning letters', 'I read with help', 'I read on my own'],
  listen: [
    'Listening',
    'I need the words in front of me',
    'I can follow short phrases',
    'I understand speech easily',
  ],
  write: ['Writing', 'I need the letter tray', 'I can spell familiar words', 'I can write a note'],
  speak: ['Speaking', 'I prefer to point', 'I can repeat a phrase', 'I can answer in my own words'],
};
export const backgrounds = [
  'First time',
  'Learning at home',
  'Studied at school',
  'Working through a book',
  'Have a qualification',
  'Coming back after a break',
];
export const books = ['Madinah Arabic', 'Al-Arabiyyah Bayna Yadayk', 'Another book'];
export const topics = [
  ['Bread and water', 'village'],
  ['Prices at the market', 'souk'],
  ['Directions', 'departure'],
  ['What happened yesterday', 'bedouin_stories'],
  ['Weather', 'mountain_weather'],
  ['Explaining a case', 'palace_council'],
  ['Writing letters', 'palace_chancery'],
];
export const profiles = ['beginner', 'letters', 'reader'];
export const freshStart = () => ({
  read: 0,
  listen: 0,
  write: 0,
  speak: 0,
  background: 0,
  book: 0,
  chapter: 1,
  topic: 'village',
  prompts: 'auto',
  examples: true,
});
export function safeStart(raw) {
  let p = freshStart();
  if (!raw || typeof raw !== 'object') return p;
  for (const [id, max] of [
    ...modes.map((k) => [k, 3]),
    ['background', backgrounds.length],
    ['book', books.length],
    ['chapter', 1000],
  ]) {
    if (Number.isSafeInteger(raw[id]) && raw[id] >= 0 && raw[id] < max) p[id] = raw[id];
  }
  if (!p.chapter) p.chapter = 1;
  if (['read', 'listen', 'auto'].includes(raw.prompts)) p.prompts = raw.prompts;
  if (topics.some(([, v]) => v === raw.topic)) p.topic = raw.topic;
  if (typeof raw.examples === 'boolean') p.examples = raw.examples;
  return p;
}
export function readStart(storage) {
  try {
    const value = JSON.parse((storage || globalThis.localStorage).getItem(key));
    return value ? safeStart(value) : null;
  } catch {
    return null;
  }
}
export function saveStart(p, storage) {
  try {
    (storage || globalThis.localStorage).setItem(key, JSON.stringify(safeStart(p)));
    return true;
  } catch {
    return false;
  }
}
export function fromOpening(opening) {
  const start = freshStart();
  start.read = Math.max(0, profiles.indexOf(opening?.profile));
  start.examples = start.read < 2;
  return start;
}
export function showExamples(opening, preferences = readStart()) {
  if (preferences) return preferences.examples;
  return opening?.profile !== 'reader';
}
export function newMode(opening, id, hasClip, silent, preferences = readStart()) {
  const was = opening.words?.[id]?.primary;
  if (was) return was;
  if (!hasClip || silent) return 'read';
  if (preferences?.prompts === 'listen' || preferences?.prompts === 'read')
    return preferences.prompts;
  if (preferences)
    return preferences.listen > preferences.read || !preferences.read ? 'listen' : 'read';
  return !opening.profile || opening.profile === 'beginner' ? 'listen' : 'read';
}

// Everyone sees the written form on introduction. A mixed group is a written
// comparison only. It gives no evidence of independent listening.
export function writtenContrasts(opening, id, dictionary) {
  const answer = dictionary[id];
  const seen = new Set([answer.ar]),
    meanings = new Set([answer.en]);
  return Object.keys(opening.words || {}).filter((k) => {
    const item = dictionary[k];
    if (
      !opening.words[k]?.taughtAt ||
      !item ||
      seen.has(item.ar) ||
      meanings.has(item.en) ||
      (answer.icon && item.icon === answer.icon)
    )
      return false;
    seen.add(item.ar);
    meanings.add(item.en);
    return true;
  });
}
