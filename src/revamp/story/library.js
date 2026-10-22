import { store } from '../../store/store.js';
import { setOpeningFact, startOpeningTrial, leaveOpeningTrial, rememberLibraryEntrance } from '../../store/slices/openingSlice.js';
import { WORDS, openingProgress } from '../../data/opening/learning.js';
import { NATIVE_TRIALS } from '../../data/oasis/districtTrials.js';

// The Ancient Library entrance court, kept from Codex's (src/data/oasis/libraryEntrance.js): Huda
// registers the player's arrival, three visitors need the right rooms (Leen wants quiet reading, Ruba
// is thirsty, Mazin has a letter), the player sends each one and meets them there, and the welcome
// room's board shows how letters join into words. Then Huda's entrance trial.
const fact = (id) => ({ kind: 'run', run: () => store.dispatch(setOpeningFact(id)) });
const HUDA = { who: 'Huda', whoAr: 'هُدَى' };
const DISTRICT = NATIVE_TRIALS.libraryEntrance;
const lesson = (who, word, intro) => ({ kind: 'lesson', ...who, word, context: 'library', intro });
const ROOMS = { welcome: 'The welcome reading room', tea: "Rima's tea room", courier: "Adil's courier desk" };
const VISITORS = {
  leen: { who: 'Leen', whoAr: 'لِين', wants: 'I have come a long way to read in peace. Where can I sit quietly with a book?', room: 'welcome', word: 'qiraa' },
  ruba: { who: 'Ruba', whoAr: 'رُبَى', wants: 'The road was so dry. Is there anywhere I can get a drink?', room: 'tea', word: 'shay' },
  mazin: { who: 'Mazin', whoAr: 'مَازِن', wants: 'I must send this letter home before the next caravan leaves. Who can take it?', room: 'courier', word: 'risala' },
};
export const LIBRARY_FIND = {
  ghurfa: 'in the welcome room', maktaba: 'at the library itself', bab: 'at the great door', kursi: 'on the benches', tawila: 'at my desk',
  raff: 'on the shelves inside', kitab: "at Basim's", qiraa: 'at the reading stands', kabir: "at Basim's counter", saghir: "at Basim's counter",
  jadid: "at Basim's counter", qadim: "at Basim's counter", maa: "in Rima's tea room", waraqa: "at Adil's desk", shay: "in Rima's tea room",
  risala: "at Adil's desk", kitaba: "at Adil's desk", qalam: "at Adil's desk",
};
const LOOK_WORDS = DISTRICT.words.filter((id) => !['hadha', 'hadhihi'].includes(id));

function teacher(o) {
  const w = o.words || {};
  return { teach: LOOK_WORDS.filter((id) => w[id]?.heardAt && !w[id]?.taughtAt).slice(0, 3), unheard: LOOK_WORDS.filter((id) => !w[id]?.heardAt) };
}

function trial(calm) {
  return [{ kind: 'do', run: () => {
    store.dispatch(leaveOpeningTrial());
    store.dispatch(startOpeningTrial({ at: Date.now(), token: crypto.randomUUID(), calm, words: [...DISTRICT.words].sort(() => Math.random() - 0.5), district: 'libraryEntrance' }));
    const t = store.getState().opening.trial;
    if (t?.status !== 'active') return [{ kind: 'line', ...HUDA, en: 'Not today. Come back when the words are strong.' }];
    return [
      ...t.words.map((id, i) => ({ kind: 'quiz', ...HUDA, word: id, trial: true, counter: `${i + 1} / ${t.words.length}` })),
      { kind: 'do', run: () => {
        const done = store.getState().opening.trial;
        if (done?.status === 'passed') return [{ kind: 'line', ...HUDA, en: 'Welcome to the Library, properly this time. The western road to the binders\' yard is open to you.' }];
        const missed = (done?.missed || []).map((id) => WORDS[id]?.en).filter(Boolean).join(', ');
        return [{ kind: 'line', ...HUDA, en: `Not yet, and nothing is lost. ${missed ? `Practise ${missed}; ` : ''}they go into your reviews.` }];
      } },
    ];
  } }];
}

function huda(o) {
  const f = o.facts || {};
  if (!f.metHuda) {
    return [
      { kind: 'line', ...HUDA, en: 'A traveller from the Oasis! Nabil said you might come. Let me write you into the arrivals book.' },
      lesson(HUDA, 'hadha', 'Huda taps the arrivals book: this one, here.'),
      lesson(HUDA, 'hadhihi', 'Then she points at the great library itself: and this.'),
      fact('metHuda'),
      { kind: 'line', ...HUDA, en: 'Now, a favour. Three visitors arrived this morning and none of them knows where to go. Leen, Ruba and Mazin. Will you show each of them the right room?' },
    ];
  }
  if (f.libraryEntrancePassed) return [{ kind: 'line', ...HUDA, en: "Go well. The binders' yard is west along the road." }];
  const sent = ['leen', 'ruba', 'mazin'].filter((v) => f[`met_${v}`]);
  if (sent.length < 3) return [{ kind: 'line', ...HUDA, en: `${3 - sent.length} of the visitors still need you. Ask each of them what they need.` }];
  if (!f.libraryEntranceReady) {
    return [{ kind: 'line', ...HUDA, en: 'All three settled, and in the right rooms. Thank you.' },
      { kind: 'run', run: () => store.dispatch(rememberLibraryEntrance()) }];
  }
  const { teach, unheard } = teacher(o);
  if (teach.length) return [{ kind: 'line', ...HUDA, en: 'Tell me what you have found, and I will teach it to you.' }, ...teach.map((id) => lesson(HUDA, id, `Huda writes the word for ${WORDS[id].en} in the arrivals book, slowly.`))];
  const p = openingProgress(o, Date.now(), DISTRICT);
  if (!p.ready && unheard.length) {
    const hints = unheard.slice(0, 2).map((id) => LIBRARY_FIND[id]).filter(Boolean).join(', and ');
    return [{ kind: 'line', ...HUDA, en: `There ${unheard.length === 1 ? 'is a word' : `are ${unheard.length} words`} here you have not found yet. Look ${hints}.` }];
  }
  if (!p.ready) return [{ kind: 'line', ...HUDA, en: `You know ${p.taught} of the entrance's ${p.total} words, and ${p.strong} are strong. Keep them strong, then take my trial.` }];
  return [{ kind: 'ask', ...HUDA, en: 'You are ready for the entrance trial. Shall we?', options: [
    { key: 'go', label: 'Yes', then: () => trial(false) },
    { key: 'calm', label: 'Yes, with no timer', then: () => trial(true) },
    { key: 'later', label: 'Not yet' },
  ] }];
}

function visitor(id) {
  const v = VISITORS[id];
  return (o) => {
    const f = o.facts || {};
    if (!f.metHuda) return [{ kind: 'line', ...v, en: 'Excuse me, do you work here? Perhaps Huda at the desk can help.' }];
    if (f[`sent_${id}`]) return null;
    const ask = () => ({
      kind: 'ask', ...v, en: v.wants, options: Object.entries(ROOMS).map(([key, label]) => ({
        key, label,
        then: () => (key === v.room
          ? [{ kind: 'line', ...v, en: `${label}? Thank you, I will go straight there.` }, fact(`sent_${id}`)]
          : [{ kind: 'line', ...v, en: 'Hmm, I am not sure that is what I need.' }, ask()]),
      })),
    });
    return [ask()];
  };
}

function visitorInRoom(id) {
  const v = VISITORS[id];
  return (o) => {
    const f = o.facts || {};
    if (f[`met_${id}`]) return [{ kind: 'line', ...v, en: 'This is exactly what I needed. Thank you again.' }];
    return [{ kind: 'line', ...v, en: 'You were right, this is the place.' }, lesson(v, v.word, `${v.who} smiles and shows you.`), fact(`met_${id}`)];
  };
}

function board(o) {
  return [
    { kind: 'line', en: 'The first kāf joins to the tāʾ. The whole word is book.' },
    { kind: 'line', en: 'The middle lām joins on both sides. The whole word is pen.' },
    { kind: 'line', en: 'The final tāʾ marbūṭa joins to the lām before it. The whole word is letter.' },
    ...(o.words?.kitaba?.taughtAt ? [] : [lesson({ who: 'Huda', whoAr: 'هُدَى' }, 'kitaba', 'Letters joined into words: that is writing.')]),
  ];
}

export const LIBRARY_STORY = {
  'library-court': { talk: { huda, leen: visitor('leen'), ruba: visitor('ruba'), mazin: visitor('mazin') } },
  'library-welcome': { talk: { 'leen-in': visitorInRoom('leen') }, look: { 'joined-word board': board } },
  'tea-room': { talk: { 'ruba-in': visitorInRoom('ruba') } },
  'courier-desk': { talk: { 'mazin-in': visitorInRoom('mazin') } },
};
