import { store } from '../../store/store.js';
import { setOpeningFact, startOpeningTrial, leaveOpeningTrial } from '../../store/slices/openingSlice.js';
import { WORDS, openingProgress } from '../../data/opening/learning.js';
import { SOUK_DISTRICT } from '../../data/oasis/soukCurriculum.js';
import { MARKET_LINES, MARKET_ROUNDS, MARKET_GOODS, MARKET_PRICES } from '../../data/oasis/soukMarket.js';

// The Souk, kept from Codex's Souk (src/data/oasis/soukMarket.js): Hassan's price card. The player
// asks the honey, cloth and soap sellers their prices, hears each price in Arabic and picks it back,
// then brings the card to Hassan. Arabic lines are Codex's, pending native review.
const fact = (id) => ({ kind: 'run', run: () => store.dispatch(setOpeningFact(id)) });
const HASSAN = { who: 'Hassan', whoAr: 'حَسَن' };
const SELLERS = {
  asal: { who: 'Hassan', whoAr: 'حَسَن', good: 'honey' },
  qumash: { who: 'Maryam', whoAr: 'مَرْيَم', good: 'cloth' },
  sabun: { who: 'Rashida', whoAr: 'رَشِيدَة', good: 'soap' },
};
const PRICES = Object.fromEntries(MARKET_GOODS.map((g, i) => [g, MARKET_ROUNDS[0][i]]));
const priceFact = (g) => `price_${g}`;

export const SOUK_FIND = {
  suq: 'at the Souk banner', thaman: 'at the stalls', dirham: 'by the honey stall', asal: "at Hassan's stall", qumash: "at Maryam's stall",
  khayt: 'at the thread stall', haddad: "at the smith's", miftah: "by the smith's door", sabun: "at the spicer's stall", dayf: 'at the inn',
};
const LOOK_WORDS = SOUK_DISTRICT.words.filter((id) => !id.startsWith('num_') && !['shukran', 'thaman'].includes(id));

export function soukTeaching(o) {
  const words = o.words || {};
  return {
    teach: LOOK_WORDS.filter((id) => words[id]?.heardAt && !words[id]?.taughtAt).slice(0, 3),
    unheard: LOOK_WORDS.filter((id) => !words[id]?.heardAt),
  };
}

// A seller names the price; the player picks back what they heard. Wrong picks hear it again.
function priceMoment(good) {
  const s = SELLERS[good], price = PRICES[good];
  const quote = MARKET_LINES[`marketQuote_${good}_${price}`];
  const ask = () => ({
    kind: 'ask', ...s, en: `How much did ${s.who} say the ${s.good} costs?`, keepOrder: true,
    options: MARKET_PRICES.map((n) => ({
      key: `p${n}`, ar: MARKET_LINES[`marketReply_${n}`].ar, tr: MARKET_LINES[`marketReply_${n}`].en,
      then: () => (n === price
        ? [fact(priceFact(good)), { kind: 'line', ...s, en: `That's right, ${price} dirhams. Put it on Hassan's card.` }]
        : [{ kind: 'line', ...s, en: 'Not quite. Listen again.' }, { kind: 'line', ...s, ar: quote.ar, en: quote.en }, ask()]),
    })),
  });
  return [{ kind: 'line', ...s, ar: quote.ar, en: quote.en }, ask()];
}

function trial(calm) {
  return [{ kind: 'do', run: () => {
    const words = [...SOUK_DISTRICT.words].sort(() => Math.random() - 0.5);
    store.dispatch(leaveOpeningTrial());
    store.dispatch(startOpeningTrial({ at: Date.now(), token: crypto.randomUUID(), calm, words, district: 'souk' }));
    const t = store.getState().opening.trial;
    if (t?.status !== 'active') return [{ kind: 'line', ...HASSAN, en: 'Not today. Come back when the words are strong.' }];
    return [
      ...t.words.map((id, i) => ({ kind: 'quiz', ...HASSAN, word: id, trial: true, counter: `${i + 1} / ${t.words.length}` })),
      { kind: 'do', run: () => {
        const done = store.getState().opening.trial;
        if (done?.status === 'passed') return [{ kind: 'line', ...HASSAN, en: 'You could run my stall yourself now. The Souk is yours.' }];
        const missed = (done?.missed || []).map((id) => WORDS[id]?.en).filter(Boolean).join(', ');
        return [{ kind: 'line', ...HASSAN, en: `Not yet, and nothing is lost. ${missed ? `Practise ${missed}; ` : ''}they go into your reviews.` }];
      } },
    ];
  } }];
}

function hassan(o) {
  const f = o.facts || {};
  if (!f.metHassanSouk) {
    return [
      { kind: 'line', ...HASSAN, en: 'You! The one who found my bag on the road. Welcome to the Souk, my friend.' },
      { kind: 'line', ...HASSAN, en: 'Help me with something. I need a price card: what the honey, the cloth and the soap cost today. Ask each seller and tell me what you hear.' },
      fact('metHassanSouk'),
      ...priceMoment('asal'),
    ];
  }
  if (f.soukPassed) return [{ kind: 'line', ...HASSAN, en: 'Every trader in the Oasis knows your face now. Go well.' }];
  const missing = MARKET_GOODS.filter((g) => !f[priceFact(g)]);
  if (missing.includes('asal')) return priceMoment('asal');
  if (missing.length) {
    return [{ kind: 'line', ...HASSAN, en: `Still to find: the price of the ${missing.map((g) => SELLERS[g].good).join(' and the ')}. ${missing.includes('qumash') ? 'Maryam sells cloth across the fountain. ' : ''}${missing.includes('sabun') ? 'Rashida has the soap.' : ''}` }];
  }
  if (!f.priceCard) {
    return [
      { kind: 'line', ...HASSAN, en: `Honey ${PRICES.asal}, cloth ${PRICES.qumash}, soap ${PRICES.sabun}. A perfect card!` },
      { kind: 'lesson', ...HASSAN, word: 'thaman', context: 'souk', intro: 'Hassan taps the card where the prices are written.' },
      { kind: 'lesson', ...HASSAN, word: 'shukran', context: 'souk', intro: 'Hassan puts his hand on his heart.' },
      fact('priceCard'),
    ];
  }
  const { teach, unheard } = soukTeaching(o);
  if (teach.length) {
    return [
      { kind: 'line', ...HASSAN, en: 'What have you found in the Souk? Tell me, and I will teach you properly.' },
      ...teach.map((id) => ({ kind: 'lesson', ...HASSAN, word: id, context: 'souk', intro: `Hassan points to the ${WORDS[id].en} and says its name like a trader calling it out.` })),
    ];
  }
  const p = openingProgress(o, Date.now(), SOUK_DISTRICT);
  if (!p.ready && unheard.length) {
    const hints = unheard.slice(0, 2).map((id) => SOUK_FIND[id]).filter(Boolean).join(', and ');
    return [{ kind: 'line', ...HASSAN, en: `There ${unheard.length === 1 ? 'is a word' : `are ${unheard.length} words`} in the Souk you have not found yet. Look ${hints}.` }];
  }
  if (!p.ready) return [{ kind: 'line', ...HASSAN, en: `You know ${p.taught} of the Souk's ${p.total} words, and ${p.strong} are strong. Keep them strong, then take my trial.` }];
  return [{ kind: 'ask', ...HASSAN, en: 'You are ready for the Souk trial. Shall we?', options: [
    { key: 'go', label: 'Yes', then: () => trial(false) },
    { key: 'calm', label: 'Yes, with no timer', then: () => trial(true) },
    { key: 'later', label: 'Not yet' },
  ] }];
}

function seller(good) {
  return (o) => {
    const f = o.facts || {};
    if (!f.metHassanSouk) return null;
    if (f[priceFact(good)]) return [{ kind: 'line', ...SELLERS[good], en: `${PRICES[good]} dirhams, as I said. Tell Hassan I said hello.` }];
    return priceMoment(good);
  };
}

function keeper(o) {
  if (o.words?.dayf?.taughtAt || !o.facts?.metHassanSouk) return null;
  return [
    { kind: 'line', who: 'Sahl', whoAr: 'سَهْل', en: 'Come in, come in! Anyone who walks through this door is my guest.' },
    { kind: 'lesson', who: 'Sahl', whoAr: 'سَهْل', word: 'dayf', context: 'souk', intro: 'Sahl bows a little and opens his hand toward the inn.' },
  ];
}

function smith(o) {
  if (o.words?.haddad?.taughtAt || !o.facts?.metHassanSouk) return null;
  return [
    { kind: 'line', who: 'Kamal', whoAr: 'كَمَال', en: 'Iron is honest. Hit it right and it does what you ask. That is all a smith knows.' },
    { kind: 'lesson', who: 'Kamal', whoAr: 'كَمَال', word: 'haddad', context: 'souk', intro: 'Kamal thumps his chest with a sooty fist: that is what he is.' },
  ];
}

export const SOUK_STORY = {
  souk: { talk: { hassan, maryam: seller('qumash'), spicer: seller('sabun'), keeper, smith } },
};
