import { store } from '../../store/store.js';
import { setOpeningProfile, setOpeningFact } from '../../store/slices/openingSlice.js';
import { LETTERS } from '../../data/opening/learning.js';
import { PHRASES } from '../../../experiments/five/shared/data.js';

// The opening's story, kept from Codex's normal play (src/components/Opening/OpeningNormalMoment.jsx)
// and the approved September stills: the sign that finds your level quietly, Mum's good
// morning and the errand, Fatima's greeting and the bread taught at the player's level.
const fact = (id) => ({ kind: 'run', run: () => store.dispatch(setOpeningFact(id)) });
const MUM = { who: 'Mum', whoAr: 'أُمِّي' };
const FATIMA = { who: 'Fatima', whoAr: 'فَاطِمَة' };

function sign(o) {
  if (o.profile) return null;
  return [
    { kind: 'line', en: "Your writing desk, under Mum's painting of home. She has written a word under the picture." },
    { kind: 'ask', ar: PHRASES.bayti.ar, sound: 'bayti', en: 'Can you read it?', options: [
      { key: 'reader', label: 'Yes: my home', then: () => store.dispatch(setOpeningProfile('reader')) },
      { key: 'letters', label: 'Some of the letters', then: () => store.dispatch(setOpeningProfile('letters')) },
      { key: 'beginner', label: 'Not yet', then: () => store.dispatch(setOpeningProfile('beginner')) },
    ] },
    { kind: 'line', en: 'Mum will be waiting downstairs.' },
  ];
}

function mum(o) {
  const f = o.facts || {};
  if (!f.metMum) {
    return [
      { kind: 'say', ...MUM, phrase: 'sabah' },
      { kind: 'reply', ...MUM, prompt: "Answer Mum's good morning", answer: 'sabahReply', wrong: ['shukran'], gentle: 'Mum smiles and waits. Try the morning reply.' },
      fact('metMum'),
      { kind: 'line', ...MUM, en: "We have dates and water, but the bread basket is empty. Bring a loaf from Fatima's bakery, just along from our door." },
      fact('errand'),
    ];
  }
  if (f.delivered) return [{ kind: 'line', ...MUM, en: 'The bread is on the table. Go and see who is out in the village, Shaykh Tariq was asking for you.' }];
  if (f.bread) return [{ kind: 'line', ...MUM, en: 'You brought the warm bread home. Breakfast is ready.' }, fact('delivered')];
  return [{ kind: 'line', ...MUM, en: "Fatima's bakery is just along from our door. Follow the smell of the oven." }];
}

function breadLesson(o) {
  const p = o.profile || 'beginner';
  const steps = [{ kind: 'say', ...FATIMA, phrase: p === 'reader' ? 'hadhaKhubz' : 'maadha' },
    { kind: 'lesson', ...FATIMA, word: 'khubz', context: 'bakery', intro: 'Fatima lifts a warm loaf from the tray before she names it.' }];
  if (p === 'beginner') steps.push(...LETTERS.slice(0, 3).map((_, index) => ({ kind: 'letter', ...FATIMA, index })));
  if (p === 'reader') steps.push({ kind: 'reply', ...FATIMA, prompt: 'Thank Fatima', answer: 'shukranJazilan', wrong: ['shukran'] });
  else steps.push({ kind: 'reply', ...FATIMA, prompt: 'Ask Fatima for bread', answer: 'wantBread', wrong: ['wantWater'],
    gentle: 'Fatima hands you a cup of water, smiling. That is water. Ask again for bread.' });
  if (p !== 'reader') steps.push({ kind: 'say', ...FATIMA, phrase: 'hadhaKhubz' });
  steps.push({ kind: 'line', en: 'You take the warm loaf. Mum is waiting for it.' }, fact('bread'));
  return steps;
}

function fatima(o) {
  const f = o.facts || {};
  if (!f.greetedFatima) {
    return [
      { kind: 'say', ...FATIMA, phrase: 'salam' },
      { kind: 'reply', ...FATIMA, prompt: "Answer Fatima's greeting", answer: 'salamReply', wrong: ['sabahReply'] },
      fact('greetedFatima'),
      ...(f.errand && !f.bread ? breadLesson(o) : [{ kind: 'line', ...FATIMA, en: 'Come back when your mother needs bread. It is always warm here.' }]),
    ];
  }
  if (f.errand && !f.bread) return breadLesson(o);
  if (f.bread && !f.delivered) return [{ kind: 'line', ...FATIMA, en: 'Take the bread home while it is warm.' }];
  if (f.delivered) return [{ kind: 'line', ...FATIMA, en: 'Every loaf starts as flour from the sacks behind me.' }, { kind: 'lesson', ...FATIMA, word: 'daqiq', context: 'bakery', intro: 'Fatima scoops a little flour into her palm.' }];
  return null;
}

// Each place's people and things: return steps, or null to use the place's own line.
const STORY = {
  bedroom: { look: { 'writing desk': sign } },
  downstairs: { talk: { umm: mum } },
  bakery: { talk: { fatima } },
};

export function storyFor(type, placeId, key) {
  const o = store.getState().opening || {};
  const fn = STORY[placeId]?.[type]?.[key];
  return fn ? fn(o) : null;
}
