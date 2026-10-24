import { store } from '../../store/store.js';
import { startOpeningTrial, leaveOpeningTrial } from '../../store/slices/openingSlice.js';
import { WORDS, openingProgress } from '../../data/opening/learning.js';
import { NATIVE_TRIALS } from '../../data/oasis/districtTrials.js';
import { district } from './district.js';

// The Desert Marketplace, the third world, kept from Codex's six Marketplace districts
// (src/data/oasis/marketArrival, provisions, makers, exchange, evening, council). Each errand follows
// Codex's story message; words that cannot be found by looking are taught along the way.
const W = (id) => WORDS[id]?.ar;
const P = (who, whoAr) => ({ who, whoAr });

const ARRIVAL = district({
  trial: 'marketArrival', label: 'Caravan Market', readyAction: 'rememberMarketArrival',
  teacher: { ...P('Qasim', 'قَاسِم'), place: 'market-arrival', id: 'qasim' },
  intro: ['Welcome to the Desert Marketplace! Every caravan from every world unloads in this yard.',
    'Two requests came in on the last caravan and nobody has checked them. Help me: the scales first, then the order desk, then dispatch.'],
  firstHint: 'Iman runs the weigh house. Start with her.',
  steps: [
    { place: 'weigh-house', talk: 'iman', after: "Four weights, exactly. My scales never lie.", who: P('Iman', 'إِيمَان'), hint: 'Iman at the weigh house has the scales.',
      lines: ['A parcel for the first request. Help me weigh it.'],
      lessons: [['mizan', 'Iman sets the parcel on the brass scales.'], ['tard', 'She pats the parcel: this one.'], ['wazn', 'The pan settles: its weight.']],
      end: ['Four weights exactly. Take the note to Nawal at the order desk.'] },
    { place: 'order-desk', talk: 'nawal', after: "Five sacks, checked twice. The order is right.", who: P('Nawal', 'نَوَال'), hint: 'Nawal at the order desk checks the requests.',
      lines: ['The second request is from a customer in the provision lanes. The note says five sacks.'],
      lessons: [['talab', 'Nawal holds up the request.'], ['zabun', 'She points at the name: the customer.'], ['kam', 'She asks you, tapping the number: how many?']],
      ask: { en: 'How many sacks did the customer ask for?', options: [{ ar: W('num_3'), tr: 'three' }, { ar: W('num_5'), tr: 'five', right: true }, { ar: W('num_7'), tr: 'seven' }], wrong: 'Read the note again: five sacks.' },
      end: ['Five sacks, correct. Usama will dispatch both requests from the caravanserai.'] },
    { place: 'market-arrival', talk: 'usama', after: "Both requests went out with the morning caravan.", who: P('Usama', 'أُسَامَة'), hint: 'Usama at the caravanserai sends the requests out.',
      lines: ['Both requests checked? Then off they go.'],
      lessons: [['taslim', 'Usama hands both parcels to a carrier: delivery.'], ['mustalim', 'He reads out who will receive them: the recipient.'], ['mustawda', 'The rest goes into the warehouse behind him.']] },
  ],
  find: { tajir: 'among the traders in the yard', mustawda: 'at the warehouse' },
  readyLine: 'Weighed, checked and dispatched. You are a born trader.',
  passedLine: 'Every word, every number. Rami in the provision lanes is expecting you.', doneLine: 'The provision lanes are west of the yard.',
});

const PROVISIONS = district({
  trial: 'provisions', label: 'Provision Lanes', readyAction: 'rememberProvisions',
  teacher: { ...P('Rami', 'رَامِي'), place: 'provision-square', id: 'rami' },
  intro: ['The shared kitchen is empty and forty guests arrive tonight. We need to stock it.', 'See what Bashir the grocer has, find something for what is missing, and fill the kitchen.'],
  firstHint: "Bashir's grocery is on the square.",
  steps: [
    { place: 'grocer', talk: 'bashir', after: "No lentils today, but Harun found something good.", who: P('Bashir', 'بَشِير'), hint: "Start at Bashir's grocery.",
      lines: ['Onions, carrots, rice, oil: all here. But no lentils today, not one.'],
      lessons: [['baqqal', 'Bashir taps his apron: the grocer.'], ['mawjud', 'He sweeps his hand over the full shelves: available.']],
      end: ['Ask Harun at the grain store. He may have something instead.'] },
    { place: 'grain-store', talk: 'harun', after: "Beans instead of lentils. Nobody complained.", who: P('Harun', 'هَارُون'), hint: 'Harun at the grain store may have something instead of lentils.',
      lines: ['No lentils? Then take fava beans. They cook the same way.'],
      lessons: [['badil', 'Harun holds up a scoop of fava beans: an alternative.']],
      ask: { en: 'Instead of lentils, what will you take?', options: [{ ar: W('ful'), tr: 'fava beans', right: true }, { ar: W('sukkar'), tr: 'sugar' }], wrong: 'Sugar will not make a stew. Try again.' },
      end: ['Two bags of beans, then. Take them to Sanaa in the kitchen.'] },
    { place: 'shared-kitchen', talk: 'sanaa', after: "The pot is full and the kitchen smells wonderful.", who: P('Sanaa', 'سَنَاء'), hint: 'Sanaa in the shared kitchen is waiting for the food.',
      lines: ['Beans, onions, rice, oil. Now we can cook for forty!'],
      lessons: [['matbakh', 'Sanaa spreads her arms: her kitchen.'], ['kis', 'She empties the bag into the pot.'], ['salla', 'And hangs the empty basket on its hook.']] },
  ],
  find: { basal: "at Bashir's", jazar: "at Bashir's", tamatim: 'at the stalls', ruzz: 'in the grain store', adas: 'in the grain store', ful: 'in the grain store',
    batatis: 'at the stalls', milh: 'in the kitchen', sukkar: 'in the kitchen', zayt: "at Bashir's", khubz: 'in the bread lane', daqiq: 'in the grain store' },
  readyLine: 'A full kitchen, and nobody went without. Thank you.',
  passedLine: 'Every word in the larder. Nabil in the Craft Streets has broken things waiting for you.', doneLine: 'The Craft Streets are east.',
});

const MAKERS = district({
  trial: 'makers', label: 'Craft Streets', readyAction: 'rememberMakers',
  teacher: { ...P('Nabil', 'نَبِيل'), place: 'makers-court', id: 'nabil' },
  intro: ['Welcome to the Craft Streets. Three pieces came back broken and I need them mended by tonight.', 'A cracked jar for Salma, a hammer with a broken handle for Idris, a cloth with a hole for Huda.'],
  firstHint: 'Salma at the pottery has the jar.',
  steps: [
    { place: 'pottery', talk: 'salma', after: "The jar is mended. You can hardly see the crack.", who: P('Salma', 'سَلْمَى'), hint: 'Salma at the pottery has the cracked jar.',
      lines: ['Look, a crack right down the side. Clay forgives, if you are patient.'],
      lessons: [['shaqq', 'Salma runs her finger down the crack.'], ['tin', 'She presses fresh clay into it.'], ['maksur', 'This one was broken; now it is whole.']] },
    { place: 'metalwork', talk: 'idris', after: "The hammer has a new handle. It will last years.", who: P('Idris', 'إِدْرِيس'), hint: 'Idris at the metalwork shop has the hammer.',
      lines: ['The head is fine. It is the handle that snapped.'],
      lessons: [['mitraqa', 'Idris lifts the hammer.'], ['miqbad', 'He shows the snapped handle.'], ['islah', 'He fits a new handle of olive wood: the repair.']] },
    { place: 'textile-room', talk: 'huda', after: "The cloth is whole again, and the stitches hardly show.", who: P('Huda', 'هُدَى'), hint: 'Huda in the textile room has the torn cloth.',
      lines: ['A hole, right in the middle. We will patch it so nobody can tell.'],
      lessons: [['thuqb', 'Huda pokes a finger through the hole.'], ['ruqaa', 'She cuts a patch to fit.'], ['madda', 'Then shows you the material: the same weave exactly.']] },
  ],
  find: { sani: 'among the makers', warsha: 'at the workshops', adah: 'at the tool rack', hadid: "at Idris's", khashab: 'by the timber', mismar: 'on the workbench', qita: 'on the workbench',
    ibra: 'in the textile room', khayt: 'in the textile room', qumash: 'in the textile room', jarra: 'at the pottery' },
  readyLine: 'Jar, hammer and cloth, all mended. Good work.',
  passedLine: 'Every tool named. Firas at the Exchange will make a trader of you.', doneLine: 'The Exchange is south.',
});

const EXCHANGE = district({
  trial: 'exchange', label: 'Exchange', readyAction: 'rememberExchange',
  teacher: { ...P('Firas', 'فِرَاس'), place: 'exchange-plaza', id: 'firas' },
  intro: ["A customer's bill does not match her order. Find out why, correct it, and settle it properly."],
  firstHint: 'Hala at the shared counter has the bill.',
  steps: [
    { place: 'shared-counter', talk: 'hala', after: "The bill is paid and filed.", who: P('Hala', 'هَالَة'), hint: 'Hala at the shared counter has the bill.',
      lines: ['Four jars of oil at four dirhams each. The bill says twenty.'],
      lessons: [['fatura', 'Hala lays the bill on the counter.'], ['sir', 'She points at the price of one jar.'], ['majmu', 'And at the total at the bottom.'], ['num_20', 'Twenty, it says.']],
      end: ['Mahir in the account room will check the sums.'] },
    { place: 'account-room', talk: 'mahir', after: "Sixteen, and every sum checked.", who: P('Mahir', 'مَاهِر'), hint: 'Mahir in the account room checks the sums.',
      lines: ['Four jars at four each. Let me calculate.'],
      lessons: [['ahsub', 'Mahir counts on his fingers.'], ['uraji', 'He reviews the bill line by line.'], ['num_16', 'Sixteen, not twenty.'], ['usahhih', 'He corrects the total.']],
      ask: { en: 'What is the correct total?', options: [{ ar: W('num_16'), tr: 'sixteen', right: true }, { ar: W('num_20'), tr: 'twenty' }], wrong: 'Four jars at four dirhams each. Count again.' },
      end: ['Sixteen. Adnan at the exchange house will settle it.'] },
    { place: 'exchange-house', talk: 'adnan', after: "Settled, fairly. Come back any time.", who: P('Adnan', 'عَدْنَان'), hint: 'Adnan at the exchange house will settle the bill.',
      lines: ['She paid twenty in coins. Sixteen is owed. So she gets four back.'],
      lessons: [['adfa', 'Adnan counts the coins she paid.'], ['naqd', 'Cash, in his palm.'], ['zaid', 'Four dirhams too much: extra.'], ['baqin', 'He hands back the remainder.'], ['num_12', 'And notes twelve jars still in stock.']] },
  ],
  find: { hisab: 'at the account room', umla: 'at the coin table', nuqud: 'at the coin table', dirham: 'at the coin table', khata: 'on the bill', sahih: 'on the bill' },
  readyLine: 'Order, bill and change, all correct. Well done.',
  passedLine: 'Every coin counted. Safwan runs the Evening Market: he is expecting you at dusk.', doneLine: 'The Evening Market is west.',
});

const EVENING = district({
  trial: 'evening', label: 'Evening Market', readyAction: 'rememberEvening',
  teacher: { ...P('Safwan', 'صَفْوَان'), place: 'evening-square', id: 'safwan' },
  intro: ['Two groups of guests arrive tonight and want to meet. We need a room for them, and an invitation for each group.'],
  firstHint: 'Maysun in the coffee room knows every room in the market.',
  steps: [
    { place: 'coffee-room', talk: 'maysun', after: "The story room was the right choice.", who: P('Maysun', 'مَيْسُون'), hint: 'Maysun in the coffee room will help choose a room.',
      lines: ['There are two rooms. The story room is quiet but narrow. The hall is spacious but noisy.'],
      lessons: [['hadi', 'Maysun lowers her voice: quiet.'], ['sakhib', 'She waves toward the hall: noisy.'], ['wasi', 'Spacious.'], ['dayyiq', 'Narrow.']],
      ask: { en: 'Twelve guests want to talk quietly. Which room suits them?', options: [{ label: 'The quiet story room, if they squeeze in', right: true }, { label: 'The noisy hall' }], wrong: 'They want to talk quietly. Think again.' },
      end: ['The story room. Ask Razan if it is free.'] },
    { place: 'story-room', talk: 'razan', after: "Both groups had their evening. The room is quiet again.", who: P('Razan', 'رَزَان'), hint: 'Razan keeps the story room.',
      lines: ['Tonight? It was occupied, but the storyteller has gone home. It is empty now.'],
      lessons: [['mashghul', 'Razan points at the cushions where someone sat earlier: occupied.'], ['farigh', 'Now: empty.'], ['munasib', 'Suitable, she says, for twelve.'], ['hudu', 'And calm.']] },
    { place: 'evening-square', talk: 'walid', after: "Both groups of guests are happy. That is rare.", who: P('Walid', 'وَلِيد'), hint: 'Walid at the inn court speaks for both groups of guests.',
      lines: ['A room for both our groups? We accept, with thanks.'],
      lessons: [['mawid', 'Walid repeats the time to be sure: the appointment.'], ['liqa', 'A meeting, at last.'], ['duyuf', 'He bows: we are your guests.']] },
  ],
  find: { maqad: 'in the coffee room', qahwa: 'in the coffee room', fanus: 'on Lantern Lane', saha: 'in the inn court', qaa: 'at the hall', misbah: 'on Lantern Lane',
    dayf: 'at the inn', shay: 'in the coffee room', badil: 'at the stalls' },
  readyLine: 'A quiet room, two groups invited, and coffee for everyone. Wonderful.',
  passedLine: 'Every word by lamplight. Sabir at the Trade Council will want to meet you.', doneLine: 'The Trade Council is north.',
});

const COUNCIL = district({
  trial: 'council', label: 'Trade Council', readyAction: 'rememberCouncil',
  teacher: { ...P('Sabir', 'صَابِر'), place: 'council-court', id: 'sabir' },
  intro: ['The farmers have sent an offer for our salt, and a cart must leave by tomorrow. Help me reach an agreement.'],
  firstHint: 'Fadila and Basira are in the council room with the offer.',
  steps: [
    { place: 'council-room', talk: 'fadila', after: "The offer was accepted. A good day for the council.", who: P('Fadila', 'فَضِيلَة'), hint: 'Fadila in the council room has the offer.',
      lines: ['Their offer: two carts of grain for four of salt. One condition: delivery by tomorrow.'],
      lessons: [['ardOffer', 'Fadila holds up the letter: the offer.'], ['shart', 'She underlines one line: the condition.'], ['ghadan', 'Tomorrow.']],
      ask: { en: 'Do we accept the offer?', options: [{ label: 'Accept: the condition is fair', right: true }, { label: 'Refuse it' }], wrong: 'Sabir wants an agreement. Is the condition fair?' },
      end: ['Accepted. Rim in the contract room will write it up.'] },
    { place: 'contract-room', talk: 'rim', after: "Written up and signed. Nothing left to argue about.", who: P('Rim', 'رِيم'), hint: 'Rim in the contract room writes up agreements.',
      lines: ['An agreement between partners, approved by the council.'],
      lessons: [['qubul', 'Rim writes: accepted.'], ['rafd', 'She crosses out the box marked refused.'], ['ittifaq', 'The agreement.'], ['sharik', 'She names both sides: partners.'], ['muwafaqa', 'And the council stamps its approval.']] },
    { place: 'warehouse', talk: 'suhayl', after: "The cart is loaded and tied down.", who: P('Suhayl', 'سُهَيْل'), hint: 'Suhayl at the warehouse loads the cart.',
      lines: ['Four sacks of salt on one cart. It is a long way, but we leave at dawn.'],
      lessons: [['humula', 'Suhayl lashes down the cargo.'], ['miqdar', 'He checks the amount against the agreement.'], ['naql', 'Transport, by cart.'], ['masafa', 'He squints at the road: a long distance.'], ['waqt', 'Plenty of time, if they leave at dawn.']] },
  ],
  find: { araba: 'at the cart', wathiqa: 'in the contract room', tarikh: 'in the contract room', tawqi: 'in the contract room', yawm: 'on the council board' },
  readyLine: 'An agreement made, signed and loaded. The council thanks you.',
  passedLine: 'You speak like a council member. Tahir, the Marketplace scholar, is in the contract room.', doneLine: 'Tahir waits in the contract room.',
});

// Tahir, the Marketplace master scholar.
const TAHIR = { who: 'Tahir', whoAr: 'طَاهِر' };
const MASTER = NATIVE_TRIALS.marketMaster;
function tahir(o) {
  const f = o.facts || {};
  if (!f.councilPassed) return [{ kind: 'line', ...TAHIR, en: 'When the Trade Council is satisfied, come to me.' }];
  if (f.marketMasterPassed) return [{ kind: 'line', ...TAHIR, en: 'Your third manuscript page. The Farmland road begins at the council court.' }];
  const w = o.words || {};
  const teach = MASTER.words.filter((id) => w[id]?.heardAt && !w[id]?.taughtAt).slice(0, 3);
  if (teach.length) return [{ kind: 'line', ...TAHIR, en: 'Words of the Marketplace you have met but not learned. Let me teach them.' }, ...teach.map((id) => ({ kind: 'lesson', ...TAHIR, word: id, context: 'marketMaster', intro: `Tahir writes the word for ${WORDS[id]?.en}.` }))];
  const p = openingProgress(o, Date.now(), MASTER);
  if (!p.ready) return [{ kind: 'line', ...TAHIR, en: `You know ${p.taught} of the Marketplace's ${p.total} words, and ${p.strong} are strong. When every one is strong, take my challenge.` }];
  const run = (calm) => [{ kind: 'do', run: () => {
    store.dispatch(leaveOpeningTrial());
    store.dispatch(startOpeningTrial({ at: Date.now(), token: crypto.randomUUID(), calm, words: [...MASTER.words].sort(() => Math.random() - 0.5), district: 'marketMaster' }));
    const t = store.getState().opening.trial;
    if (t?.status !== 'active') return [{ kind: 'line', ...TAHIR, en: 'Not today.' }];
    return [...t.words.map((id, i) => ({ kind: 'quiz', ...TAHIR, word: id, trial: true, counter: `${i + 1} / ${t.words.length}` })),
      { kind: 'do', run: () => [{ kind: 'line', ...TAHIR, en: store.getState().opening.trial?.status === 'passed' ? 'Not one word missed. This third manuscript page is yours.' : 'Not yet, and nothing is lost. Your reviews will bring the words back.' }] }];
  } }];
  return [{ kind: 'ask', ...TAHIR, en: 'Every word of the Marketplace. Are you ready?', options: [
    { key: 'go', label: 'Yes', then: () => run(false) }, { key: 'calm', label: 'Yes, with no timer', then: () => run(true) }, { key: 'later', label: 'Not yet' }] }];
}

function merge(...parts) {
  const out = {};
  for (const part of parts) for (const [place, kinds] of Object.entries(part)) for (const [type, fns] of Object.entries(kinds)) Object.assign(((out[place] ??= {})[type] ??= {}), fns);
  return out;
}

export const MARKETPLACE_STORY = merge(ARRIVAL, PROVISIONS, MAKERS, EXCHANGE, EVENING, COUNCIL, { 'contract-room': { talk: { tahir } } });
