import { store } from '../../store/store.js';
import { startOpeningTrial, leaveOpeningTrial } from '../../store/slices/openingSlice.js';
import { WORDS, openingProgress } from '../../data/opening/learning.js';
import { NATIVE_TRIALS } from '../../data/oasis/districtTrials.js';
import { district } from './district.js';

// The Farmland, the fourth world, kept from Codex's six Farmland districts (farmVillage, canal, orchard,
// animalCare, farmWorkshops, harvest) and Akram's world challenge. Each errand follows Codex's story
// message; action words (I sow, I carry, I open...) are taught by the people doing them.
const W = (id) => WORDS[id]?.ar;
const P = (who, whoAr) => ({ who, whoAr });

const VILLAGE = district({
  trial: 'farmVillage', label: 'Farm Village', readyAction: 'rememberFarmVillage',
  teacher: { ...P('Naim', 'نَعِيم'), place: 'farm-square', id: 'naim' },
  intro: ['Welcome to the farm! Everybody works here, and everybody eats. Will you work a day with us?'],
  introLessons: [['amalWork', 'Naim spreads his arms over the fields: work.'], ['aamal', 'He taps his chest: I work.']],
  firstHint: 'Hajar on Field Lane will show you the beds.',
  steps: [
    { place: 'farm-square', talk: 'hajar', after: "Both beds are done. The soil will rest now.", who: P('Hajar', 'هَاجَر'), hint: 'Hajar on Field Lane will show you the beds.',
      lines: ['Two kinds of bed: one ready for seed, one ready to pick. We start at the first.'],
      lessons: [['abda', 'Hajar kneels at the end of the row: I begin.'], ['azra', 'She presses a seed into the soil: I sow.'], ['badhra', 'A seed.'], ['turab', 'Soil.']],
      end: ['Now the carrots in the second bed. Zubayr has the tools.'] },
    { place: 'tool-shed', talk: 'zubayr', after: "Every tool back on its hook. That is the rule of my shed.", who: P('Zubayr', 'زُبَيْر'), hint: 'Zubayr in the tool shed has the tools.',
      lines: ['The fork for the carrots, the basket to carry them.'],
      lessons: [['ajma', 'Zubayr mimes pulling carrots: I collect.'], ['ahmil', 'He lifts the full basket: I carry.'], ['khutwa', 'One step at a time on the narrow path.']],
      end: ['Take the carrots to Samah in the kitchen.'] },
    { place: 'farm-kitchen', talk: 'samah', after: "The carrots are in the pot already. Thank you.", who: P('Samah', 'سَمَاح'), hint: 'Samah in the farm kitchen is waiting for the carrots.',
      lines: ['Carrots! Wash them, and then sit. You have earned it.'],
      lessons: [['aghsil', 'Samah plunges the carrots into the basin: I wash.'], ['artah', 'She points you to the bench: I rest.']] },
  ],
  find: { haql: 'in the fields', adah: 'at the tool shed', jazar: 'in the carrot bed', salla: 'by the beds', maa: 'at the trough', tartib: 'in the tool shed', sabahTime: 'at the morning bell', masa: 'at the evening bell' },
  readyLine: 'A full day of farm work. Now you know why we sleep so well.',
  passedLine: 'Every word of the farm. Hamid at the Canal Junction will show you where the water goes.', doneLine: 'The canal is east.',
});

const CANAL = district({
  trial: 'canal', label: 'Canal Junction', readyAction: 'rememberCanal',
  teacher: { ...P('Hamid', 'حَامِد'), place: 'canal-junction', id: 'hamid' },
  intro: ['The canal splits here: right to the garden, left to the fields. Today both need water, one after the other.'],
  firstHint: 'Lubna in the sluice house controls the gates.',
  steps: [
    { place: 'sluice-house', talk: 'lubna', who: P('Lubna', 'لُبْنَى'), hint: 'Lubna in the sluice house controls the gates.',
      lines: ['First the right-hand gate, to the garden. Open it!'],
      lessons: [['iftahi', 'Lubna calls to you: open!'], ['aftah', 'You turn the wheel: I open.'], ['miqbad', 'By its handle.'], ['yamin', 'The right-hand gate.']],
      end: ['Then close it, and turn the water left.'] },
    { place: 'sluice-house', talk: 'lubna', after: "Both routes tried, the water knows its way now.", who: P('Lubna', 'لُبْنَى'), hint: 'Back to Lubna for the second route.',
      lines: ['Now close the right. Direct the water left, to the fields.'],
      lessons: [['aghliqi', 'Close!'], ['ughliq', 'I close.'], ['wajjihi', 'Direct it!'], ['uwajjih', 'I direct.'], ['yasar', 'To the left.']],
      ask: { en: 'Which comes first?', options: [{ label: 'Close the right gate, then open the left', right: true }, { label: 'Open the left gate, then close the right' }], wrong: 'If both are open, the garden floods. Close first.' } },
    { place: 'canal-junction', talk: 'hanan', after: "The water garden is drinking. Listen to it.", who: P('Hanan', 'حَنَان'), hint: 'Hanan in the water garden will tell you if the water arrived.',
      lines: ['The garden basin is full, and the field channel is running. Both routes worked!'],
      lessons: [['awwalan', 'Hanan counts on her fingers: firstly,'], ['thumma', 'then,'], ['hadiqa', 'and the garden drinks.']] },
  ],
  find: { qanaa: 'at the canal', hawd: 'at the basins', masdar: 'at the source', maa: 'in the canal', nabta: 'in the water garden', qabl: 'on the gate notice', baad: 'on the gate notice', tartib: 'on the gate notice' },
  readyLine: 'Right, then left, in the right order. The farm thanks you.',
  passedLine: 'Every gate and every word. Salih in the orchard needs your eyes for the fruit.', doneLine: 'The orchard is north.',
});

const ORCHARD = district({
  trial: 'orchard', label: 'Orchard', readyAction: 'rememberOrchard',
  teacher: { ...P('Salih', 'صَالِح'), place: 'sorting-yard', id: 'salih' },
  intro: ['The fruit is in. Two batches to sort: the ripe and sweet ones for the market, the firm ones for the preserving kitchen.'],
  firstHint: 'Dalia at the orchard gate has the first batch.',
  steps: [
    { place: 'sorting-yard', talk: 'dalia', after: "The first batch is in. The trees are lighter for it.", who: P('Dalia', 'دَالْيَا'), hint: 'Dalia at the orchard gate has the first batch.',
      lines: ['Taste this pomegranate. And this apple.'],
      lessons: [['nadij', 'Dalia splits the pomegranate: ripe.'], ['hulw', 'Sweet.'], ['hamidTaste', 'The green apple makes you wince: sour.'], ['tari', 'This pear is soft.'], ['sulb', 'This one is firm.']],
      ask: { en: 'Which goes to the market?', options: [{ label: 'The ripe, sweet fruit', right: true }, { label: 'The sour, firm fruit' }], wrong: 'Market buyers want sweet fruit.' } },
    { place: 'sorting-yard', talk: 'fouad', after: "Firm fruit one side, soft the other. Nothing wasted.", who: P('Fouad', 'فُؤَاد'), hint: 'Fouad at the sorting bench sorts the batches.',
      lines: ['Sweet ones in the left basket, firm ones in the right.'],
      lessons: [['afriz', 'Fouad drops a fruit into each basket: I sort.'], ['akhtar', 'He holds up the best one: I choose.']] },
    { place: 'preserving-kitchen', talk: 'asma', after: "The jars are sealed. Winter will taste of summer.", who: P('Asma', 'أَسْمَاء'), hint: 'Asma in the preserving kitchen takes the firm fruit.',
      lines: ['Firm fruit for jam and drying. Perfect. Tell Salih both batches arrived.'] },
  ],
  find: { tuffah: 'at the apple trees', inab: 'at the vines', rumman: 'at the pomegranate trees', kabir: 'at the sorting bench', saghir: 'at the sorting bench', munasib: 'at the sorting bench',
    salla: 'by the baskets', color_red: 'among the pomegranates', color_green: 'among the apples', maa: 'at the well', tartib: 'at the sorting bench' },
  readyLine: 'Both batches sorted and delivered. You have a good eye.',
  passedLine: 'Ripe and sweet, every answer. Yahya in the keeper\'s yard needs a careful observer.', doneLine: "The keeper's yard is west.",
});

const ANIMALS = district({
  trial: 'animalCare', label: 'Animal care', readyAction: 'rememberAnimalCare',
  teacher: { ...P('Yahya', 'يَحْيَى'), place: 'keepers-yard', id: 'yahya' },
  intro: ['Look after the animals with me today. Something has changed overnight: the trough and the gate. Watch closely.'],
  introLessons: [['riaya', 'Yahya strokes a cow: care.'], ['araa', 'I tend them every day.']],
  firstHint: 'Look at the trough and the pasture gate first.',
  steps: [
    { place: 'keepers-yard', look: 'trough', hint: 'Look closely at the trough.',
      lines: ['The trough is leaking: a crack in its side, and it is only half full.'],
      lessons: [['ulahiz', 'Yahya kneels by it: I observe.'], ['naqis', 'Incomplete: half full.'], ['maksur', 'Broken, there.']] },
    { place: 'keepers-yard', look: 'pasture gate', hint: 'Now look at the pasture gate.',
      lines: ['The pasture gate hangs off one hinge. The sheep could walk right out.'],
      lessons: [['uballigh', 'Yahya nods: we must report it.']] },
    { place: 'keepers-yard', talk: 'dawud', after: "The animals are fed and watered. A quiet stable is a happy one.", who: P('Dawud', 'دَاوُد'), hint: 'Tell Dawud at the stable what you saw.',
      lines: ['A cracked trough and a broken gate? Let us fix them now.'],
      lessons: [['uslih', 'Dawud picks up his tools: I repair.'], ['islah', 'The repair takes no time.'], ['muslah', 'Repaired, both of them.'], ['raai', 'He waves to the herder on the hill.']] },
  ],
  find: { maraa: 'at the pasture', ghanam: 'among the sheep', baqara: 'among the cows', maa: 'at the trough', bab: 'at the gate', jamal: 'at the stable', tibn: 'by the straw',
    hisan: 'at the stable', habl: 'by the rope', hawd: 'at the trough' },
  readyLine: 'Observed, reported and repaired. The animals are safe.',
  passedLine: 'You care for them as well as I do. Sadiq at the workshops needs another pair of hands.', doneLine: 'The workshops are south.',
});

const WORKSHOPS = district({
  trial: 'farmWorkshops', label: 'Farm Workshops', readyAction: 'rememberFarmWorkshops',
  teacher: { ...P('Sadiq', 'صَادِق'), place: 'workshop-court', id: 'sadiq' },
  intro: ['Two orders today: flour from the mill for the kitchen, and a new bread tray from the joinery. Firstly the mill.'],
  firstHint: 'Marwan at the mill grinds the wheat.',
  steps: [
    { place: 'workshop-court', talk: 'marwan', after: "The mill is resting. Good flour today.", who: P('Marwan', 'مَرْوَان'), hint: 'Marwan at the mill grinds the wheat.',
      lines: ['A bag of wheat, ground fine. Watch the stones turn.'],
      lessons: [['qamh', 'Marwan pours in the wheat.'], ['mathana', 'The mill rumbles.'], ['athhan', 'I grind, he says.'], ['tahhan', 'The miller.']],
      end: ['Flour, ready. Now the tray.'] },
    { place: 'joinery', talk: 'imran', after: "The tray is sanded smooth. Not a splinter on it.", who: P('Imran', 'عِمْرَان'), hint: 'Imran in the joinery makes the tray.',
      lines: ['A tray from one good plank. I prepare it, you carry it.'],
      lessons: [['najjar', 'Imran: a carpenter.'], ['lawh', 'One good plank.'], ['ujahhiz', 'I prepare it.'], ['siniyya', 'A bread tray.'], ['jahiz', 'Ready.']] },
    { place: 'workshop-court', talk: 'sadiq2', after: "Flour and tray together. That is how a workshop works.", who: P('Sadiq', 'صَادِق'), hint: 'Bring both to Sadiq.',
      lines: ['Flour and a tray, both delivered. Finally!'],
      lessons: [['akhiran', 'Sadiq laughs: finally.']] },
  ],
  find: { daqiq: 'at the mill', khashab: 'at the joinery', kis: 'at the mill', ahmil: 'with the carriers', awwalan: 'on the order board', thumma: 'on the order board',
    qabl: 'on the order board', baad: 'on the order board', taslim: 'at the delivery bench', badhra: 'in the seed store' },
  readyLine: 'Two orders, both done. Thank you.',
  passedLine: 'Every word of the workshops. The harvest is coming: Fathi will need the whole farm.', doneLine: 'The harvest green is north.',
});

const HARVEST = district({
  trial: 'harvest', label: 'Harvest', readyAction: 'rememberHarvest',
  teacher: { ...P('Fathi', 'فَتْحِي'), place: 'harvest-green', id: 'fathi' },
  intro: ['The harvest! Everyone works together. First we agree a plan, then we each take a part.'],
  introLessons: [['hasad', 'Fathi sweeps his hand across the golden fields: the harvest.'], ['mawsim', 'The season for it.']],
  firstHint: 'Bushra on the mill route has the plan.',
  steps: [
    { place: 'harvest-green', talk: 'bushra', after: "Everyone knew the plan, so everyone finished on time.", who: P('Bushra', 'بُشْرَى'), hint: 'Bushra has the plan.',
      lines: ['Here is the plan: three portions. One for the barn, one for the kitchen, one for the seed library.'],
      lessons: [['khutta', 'Bushra unrolls the plan.'], ['fariq', 'Three teams.'], ['taqsim', 'A fair distribution.'], ['awwalan', 'Firstly the barn.'], ['thumma', 'Then the kitchen.'], ['akhiran', 'Finally the seed library.']] },
    { place: 'harvest-green', talk: 'hamza', after: "Field cleared. My back thanks you.", who: P('Hamza', 'حَمْزَة'), hint: 'Hamza in the field needs a hand.',
      lines: ['Help me gather, and we carry together.'],
      lessons: [['usaaid', 'You take one end: I help.'], ['ataawan', 'We cooperate.'], ['taawun', 'Cooperation.'], ['usharik', 'I take part.']] },
    { place: 'harvest-kitchen', talk: 'maimuna', after: "Every portion served. Nobody went home hungry.", who: P('Maimuna', 'مَيْمُونَة'), hint: 'Maimuna in the kitchen takes the last portion.',
      lines: ['The last portion! The harvest is in.'],
      lessons: [['antahi', 'Maimuna wipes her hands: I finish.']] },
  ],
  find: { sayf: 'on the season board', shita: 'on the season board', rabiSeason: 'on the season board', kharif: 'on the season board', ahmil: 'with the carriers', ajma: 'in the fields', tartib: 'on the plan board' },
  readyLine: 'Every portion where it belongs. The harvest is in!',
  passedLine: 'You are part of the farm now. Akram, the Farmland scholar, is in the seed library.', doneLine: 'Akram waits in the seed library.',
});

const AKRAM = { who: 'Akram', whoAr: 'أَكْرَم' };
const MASTER = NATIVE_TRIALS.farmlandMaster;
function akram(o) {
  const f = o.facts || {};
  if (!f.harvestPassed) return [{ kind: 'line', ...AKRAM, en: 'When the harvest is in, come to me.' }];
  if (f.farmlandMasterPassed) return [{ kind: 'line', ...AKRAM, en: 'Your fourth manuscript page. The camp road leads to the Bedouin Camp.' }];
  const w = o.words || {};
  const teach = MASTER.words.filter((id) => w[id]?.heardAt && !w[id]?.taughtAt).slice(0, 3);
  if (teach.length) return [{ kind: 'line', ...AKRAM, en: 'Words of the Farmland you have met but not learned. Let me teach them.' }, ...teach.map((id) => ({ kind: 'lesson', ...AKRAM, word: id, context: 'farmlandMaster', intro: `Akram writes the word for ${WORDS[id]?.en}.` }))];
  const p = openingProgress(o, Date.now(), MASTER);
  if (!p.ready) return [{ kind: 'line', ...AKRAM, en: `You know ${p.taught} of the Farmland's ${p.total} words, and ${p.strong} are strong. When every one is strong, take my challenge.` }];
  const run = (calm) => [{ kind: 'do', run: () => {
    store.dispatch(leaveOpeningTrial());
    store.dispatch(startOpeningTrial({ at: Date.now(), token: crypto.randomUUID(), calm, words: [...MASTER.words].sort(() => Math.random() - 0.5), district: 'farmlandMaster' }));
    const t = store.getState().opening.trial;
    if (t?.status !== 'active') return [{ kind: 'line', ...AKRAM, en: 'Not today.' }];
    return [...t.words.map((id, i) => ({ kind: 'quiz', ...AKRAM, word: id, trial: true, counter: `${i + 1} / ${t.words.length}` })),
      { kind: 'do', run: () => [{ kind: 'line', ...AKRAM, en: store.getState().opening.trial?.status === 'passed' ? 'Every word of the Farmland. This fourth manuscript page is yours.' : 'Not yet, and nothing is lost. Your reviews will bring the words back.' }] }];
  } }];
  return [{ kind: 'ask', ...AKRAM, en: 'Every word of the Farmland. Are you ready?', options: [
    { key: 'go', label: 'Yes', then: () => run(false) }, { key: 'calm', label: 'Yes, with no timer', then: () => run(true) }, { key: 'later', label: 'Not yet' }] }];
}

function merge(...parts) {
  const out = {};
  for (const part of parts) for (const [place, kinds] of Object.entries(part)) for (const [type, fns] of Object.entries(kinds)) Object.assign(((out[place] ??= {})[type] ??= {}), fns);
  return out;
}
export const FARMLAND_STORY = merge(VILLAGE, CANAL, ORCHARD, ANIMALS, WORKSHOPS, HARVEST, { 'seed-library': { talk: { akram } } });
