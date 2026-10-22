import { store } from '../../store/store.js';
import { setOpeningFact, startOpeningTrial, leaveOpeningTrial, rememberCatalogue } from '../../store/slices/openingSlice.js';
import { WORDS, openingProgress } from '../../data/opening/learning.js';
import { NATIVE_TRIALS } from '../../data/oasis/districtTrials.js';

// The Catalogue hall, kept from Codex's Catalogue (src/data/oasis/catalogue.js): Dima's index holds
// three readers' requests; Basil tells which copy is which by 'this' (near) and 'that' (far); the player
// takes the right copy, corrects its card and brings it to its reader. Then Dima's trial.
const fact = (id) => ({ kind: 'run', run: () => store.dispatch(setOpeningFact(id)) });
const DIMA = { who: 'Dima', whoAr: 'دِيمَا' };
const BASIL = { who: 'Basil', whoAr: 'بَاسِل' };
const DISTRICT = NATIVE_TRIALS.catalogue;
const lesson = (who, word, intro) => ({ kind: 'lesson', ...who, word, context: 'catalogue', intro });
const REQUESTS = {
  a: { reader: 'reader-a', who: 'Nadim', whoAr: 'نَدِيم', wants: 'mujam', near: true, cardWord: 'unwan' },
  b: { reader: 'reader-b', who: 'Sahar', whoAr: 'سَحَر', wants: 'qissa', near: false, cardWord: 'muallif' },
  c: { reader: 'reader-c', who: 'Amir', whoAr: 'أَمِير', wants: 'majalla', near: true, cardWord: 'raqam' },
};
export const CATALOGUE_FIND = {
  fihris: "at my index cabinet", qaima: 'on my list', mujallad: 'on the shelves', bitaqa: 'at the card cabinet', mujam: 'on the dictionary shelf',
  qissa: 'on the story shelves', majalla: 'among the magazines', nuskha: 'where copies stand side by side', ishara: 'on the columns', juz: 'in the dictionaries',
};
const LOOK_WORDS = DISTRICT.words.filter((id) => !['hadha', 'hadhihi', 'dhalika', 'tilka', 'unwan', 'muallif', 'raqam', 'qari', 'wasf', 'mawdu', 'qaima', 'juz'].includes(id));

function teacher(o, words) {
  const w = o.words || {};
  return { teach: words.filter((id) => w[id]?.heardAt && !w[id]?.taughtAt).slice(0, 3), unheard: words.filter((id) => !w[id]?.heardAt) };
}

function trial(calm) {
  return [{ kind: 'do', run: () => {
    store.dispatch(leaveOpeningTrial());
    store.dispatch(startOpeningTrial({ at: Date.now(), token: crypto.randomUUID(), calm, words: [...DISTRICT.words].sort(() => Math.random() - 0.5), district: 'catalogue' }));
    const t = store.getState().opening.trial;
    if (t?.status !== 'active') return [{ kind: 'line', ...DIMA, en: 'Not today. Come back when the words are strong.' }];
    return [
      ...t.words.map((id, i) => ({ kind: 'quiz', ...DIMA, word: id, trial: true, counter: `${i + 1} / ${t.words.length}` })),
      { kind: 'do', run: () => {
        const done = store.getState().opening.trial;
        if (done?.status === 'passed') return [{ kind: 'line', ...DIMA, en: 'Every card in its drawer. The Script School is through the far door: Tasnim teaches there.' }];
        const missed = (done?.missed || []).map((id) => WORDS[id]?.en).filter(Boolean).join(', ');
        return [{ kind: 'line', ...DIMA, en: `Not yet, and nothing is lost. ${missed ? `Practise ${missed}; ` : ''}they go into your reviews.` }];
      } },
    ];
  } }];
}

function dima(o) {
  const f = o.facts || {};
  if (!f.metDima) {
    return [
      { kind: 'line', ...DIMA, en: 'Welcome to the Catalogue. Three readers left requests in my index this morning, and I cannot leave the cabinet.' },
      lesson(DIMA, 'qaima', 'Dima hands you her list of requests.'),
      fact('metDima'),
      { kind: 'line', ...DIMA, en: 'A dictionary for Nadim, a story for Sahar, a magazine for Amir. Basil, in the middle of the hall, knows where every copy stands.' },
    ];
  }
  if (f.cataloguePassed) return [{ kind: 'line', ...DIMA, en: 'Tasnim is waiting at the Script School.' }];
  const left = Object.keys(REQUESTS).filter((k) => !f[`given_${k}`]);
  if (left.length) return [{ kind: 'line', ...DIMA, en: `${left.length} reader${left.length === 1 ? '' : 's'} still waiting. Ask Basil for the copies.` }];
  if (!f.catalogueReady) {
    return [{ kind: 'line', ...DIMA, en: 'All three readers have their copies, with their cards put right.' },
      lesson(DIMA, 'qari', 'Dima nods toward the readers, heads down in their books.'),
      lesson(DIMA, 'mawdu', 'She shows you how each drawer is sorted by its topic.'),
      lesson(DIMA, 'juz', 'And how a long dictionary is split into parts, one volume each.'),
      { kind: 'run', run: () => store.dispatch(rememberCatalogue()) }];
  }
  const words = DISTRICT.words.filter((id) => !['hadha', 'hadhihi'].includes(id));
  const { teach, unheard } = teacher(o, words);
  if (teach.length) return [{ kind: 'line', ...DIMA, en: 'What have you found among the shelves? I will teach you.' }, ...teach.map((id) => lesson(DIMA, id, `Dima writes the ${WORDS[id].en} on a fresh card.`))];
  const p = openingProgress(o, Date.now(), DISTRICT);
  if (!p.ready && unheard.length) {
    const hints = unheard.slice(0, 2).map((id) => CATALOGUE_FIND[id]).filter(Boolean).join(', and ');
    return [{ kind: 'line', ...DIMA, en: `There ${unheard.length === 1 ? 'is a word' : `are ${unheard.length} words`} in the hall you have not found yet.${hints ? ` Look ${hints}.` : ''}` }];
  }
  if (!p.ready) return [{ kind: 'line', ...DIMA, en: `You know ${p.taught} of the hall's ${p.total} words, and ${p.strong} are strong. Keep them strong, then take my trial.` }];
  return [{ kind: 'ask', ...DIMA, en: 'You are ready for the Catalogue trial. Shall we?', options: [
    { key: 'go', label: 'Yes', then: () => trial(false) },
    { key: 'calm', label: 'Yes, with no timer', then: () => trial(true) },
    { key: 'later', label: 'Not yet' },
  ] }];
}

// Basil describes the next requested copy as 'this' (on the near stand) or 'that' (on the far stand).
function basil(o) {
  const f = o.facts || {};
  if (!f.metDima) return [{ kind: 'line', ...BASIL, en: 'Dima keeps the requests. I keep the copies.' }];
  const key = Object.keys(REQUESTS).find((k) => !f[`copy_${k}`]);
  if (!key) return [{ kind: 'line', ...BASIL, en: 'All three copies found. Take each one to its reader.' }];
  const r = REQUESTS[key], word = WORDS[r.wants];
  const w = o.words || {};
  const intro = [];
  if (!w.wasf?.taughtAt) intro.push(lesson(BASIL, 'wasf', 'Basil clears his throat: he will give you a description of each copy.'));
  if (!w.dhalika?.taughtAt) intro.push(lesson(BASIL, 'hadha', 'Basil lays his hand on the book on the near stand: this one, close by.'), lesson(BASIL, 'dhalika', 'Then he points to the far stand: that one, over there.'));
  if (!w.tilka?.taughtAt) intro.push(lesson(BASIL, 'hadhihi', 'He holds up a card beside him: this card.'), lesson(BASIL, 'tilka', 'And points at a card on the far stand: that card.'));
  const ask = () => ({
    kind: 'ask', ...BASIL, en: `The ${word.en} for ${r.who}? It is ${r.near ? 'this one' : 'that one'}. Which stand do you take it from?`,
    options: [
      { key: 'near', ar: WORDS.hadha.ar, tr: 'this one, on the near stand', then: () => (r.near ? done() : [{ kind: 'line', ...BASIL, en: 'Not that one. Listen again.' }, ask()]) },
      { key: 'far', ar: WORDS.dhalika.ar, tr: 'that one, on the far stand', then: () => (!r.near ? done() : [{ kind: 'line', ...BASIL, en: 'Not that one. Listen again.' }, ask()]) },
    ],
  });
  const done = () => [
    fact(`copy_${key}`),
    { kind: 'line', en: `You take the ${word.en}. Its card is wrong, so you write it out again.` },
    lesson(BASIL, r.cardWord, `Basil checks the card with you: the ${WORDS[r.cardWord]?.en}.`),
    { kind: 'line', ...BASIL, en: `Now take it to ${r.who}.` },
  ];
  return [...intro, ask()];
}

function reader(key) {
  const r = REQUESTS[key];
  return (o) => {
    const f = o.facts || {};
    if (f[`given_${key}`]) return [{ kind: 'line', ...r, en: 'Thank you. I could read this all day.' }];
    if (!f[`copy_${key}`]) return [{ kind: 'line', ...r, en: `I am waiting for a ${WORDS[r.wants].en}. Dima has my request.` }];
    return [{ kind: 'line', ...r, en: `My ${WORDS[r.wants].en}, and the card is right this time!` }, lesson(r, r.wants, `${r.who} opens it at once.`), fact(`given_${key}`)];
  };
}

export const CATALOGUE_STORY = {
  'catalogue-hall': { talk: { dima, basil, 'reader-a': reader('a'), 'reader-b': reader('b'), 'reader-c': reader('c') } },
};
