import { store } from '../../store/store.js';
import { startOpeningTrial, leaveOpeningTrial } from '../../store/slices/openingSlice.js';
import { WORDS, openingProgress } from '../../data/opening/learning.js';
import { NATIVE_TRIALS } from '../../data/oasis/districtTrials.js';
import { district } from './district.js';

// The Mountain Village, the sixth world, kept from Codex's six Mountain districts (mountainArrival,
// mountainHealer, mountainHearth, mountainWeather, mountainShelter, mountainPass) and Adila's world
// challenge. Each errand follows Codex's story message. Adila's challenge also asks for words from the
// supporting moments, so a few villagers teach those, three at a time.
const P = (who, whoAr) => ({ who, whoAr });

const ARRIVAL = district({
  trial: 'mountainArrival', label: 'Arrival', readyAction: 'rememberMountainArrival',
  teacher: { ...P('Mahir', 'مَاهِر'), place: 'mountain-arrival', id: 'mahir' },
  intro: ['Welcome to the mountain. Up here we look after whoever comes up the path.', 'A traveller is struggling on the last bend. Go and ask what he needs.'],
  introLessons: [['musaada', 'Mahir holds out a hand: help.'], ['haja', 'First ask what he needs.']],
  firstHint: 'The traveller is resting on the bend of the path.',
  steps: [
    { place: 'mountain-arrival', talk: 'kamal', after: 'Nearly there. Lean on me as much as you need.', who: P('Kamal', 'كَمَال'), hint: 'The traveller is resting on the bend of the path.',
      lines: ['I am all right. Well, nearly. It is a long way up.'],
      lessons: [['taab', 'Kamal wipes his forehead: fatigue.'], ['alamPain', 'He winces: pain.'], ['rukba', 'In his knee.'], ['qadam', 'And his foot.'], ['hala', 'His condition: tired, not hurt.']],
      ask: { en: 'What help does Kamal want?', options: [{ label: 'An arm to lean on, up to the rest house', right: true }, { label: 'To be carried all the way' }], wrong: 'Kamal laughs. He only needs an arm.' },
      end: ['Let us walk together, slowly.'] },
    { place: 'mountain-arrival', look: 'the last bend', hint: 'Walk with Kamal up the last bend of the path.',
      lines: ['You climb the last bend together.'],
      lessons: [['katif', 'Kamal leans on your shoulder,'], ['dhiraa', 'his forearm across yours.'], ['zahr', 'He straightens his back.'], ['jasad', 'His whole body is easier now.']] },
    { place: 'mountain-arrival', look: 'weather post', hint: 'Check the weather post by the rest house before you go in.',
      lines: ['The weather post: a rag on a pole, and a mark for the cold.'],
      lessons: [['rih', 'The rag snaps in the wind.'], ['sahab', 'Clouds are coming over the ridge.'], ['dabab', 'Fog fills the valley below.'], ['thalj', 'Snow on the peaks.'], ['bard', 'Cold.'], ['daraja', 'The mark shows the degree of cold.']] },
    { place: 'rest-house', talk: 'zayna', after: 'Kamal is warm by the fire now. Thank you for walking up with him.', who: P('Zayna', 'زَيْنَة'), hint: 'Zayna in the rest house is waiting to hear.',
      lines: ['Kamal is by the fire. Tell me, how is the weather?'],
      lessons: [['raha', 'Zayna points at Kamal by the fire: rest.'], ['harrHeat', 'The heat of the fire.'], ['zill', 'Outside the window, the porch throws a long shade on the snow.']],
      ask: { en: 'What do you report?', options: [{ label: 'Wind, cloud and fog coming. Cold.', right: true }, { label: 'Clear and warm' }], wrong: 'Look at the post again in your head: wind, cloud, fog.' } },
  ],
  readyLine: 'A traveller helped, the weather read, and everything reported. Well done.',
  passedLine: 'Every word of the arrival. Anwar at the healer\'s court could use a careful messenger.', doneLine: "The healer's court is down the path.",
});

const HEALER = district({
  trial: 'mountainHealer', label: "Healer's court", readyAction: 'rememberMountainHealer',
  teacher: { ...P('Anwar', 'أَنْوَر'), place: 'healer-court', id: 'anwar' },
  intro: ['This is the healer\'s court. Two families came this morning, and the hall is being cleaned.'],
  introLessons: [['tabib', 'Anwar taps his chest: the doctor.'], ['iyada', 'He points at the low stone building: the clinic.'], ['siha', 'We look after health here.']],
  firstHint: 'Siham at the clinic reception knows who is waiting.',
  steps: [
    { place: 'clinic', talk: 'siham', after: 'Visitors wait in the garden today, until the hall is dry.', who: P('Siham', 'سِهَام'), hint: 'Siham at the clinic reception knows who is waiting.',
      lines: ['Two appointments today, and the hall is wet from cleaning.'],
      lessons: [['mawid', 'Siham taps her book: an appointment.'], ['intizar', 'Waiting.'], ['zaair', 'A visitor.'], ['idhn', 'Visitors need permission to go in.']],
      ask: { en: 'Where do visitors wait today?', options: [{ label: 'In the garden, not the hall', right: true }, { label: 'In the hall, as usual' }], wrong: 'The hall is wet. Siham changed it.' },
      end: ['Tell Badr, he is waiting in the court.'] },
    { place: 'healer-court', talk: 'badr', after: 'She is better? Then I can stop pacing.', who: P('Badr', 'بَدْر'), hint: 'Badr is waiting in the court.',
      lines: ['The garden? Fine. Can you take a message in to my sister?'],
      lessons: [['qalaq', 'Badr wrings his hands: worry.'], ['marad', 'She has an illness.'], ['sudaa', 'A headache, three days now.'], ['risala', 'Here, a message for her.']],
      end: ['Ruqayya is inside, by the window.'] },
    { place: 'clinic', talk: 'ruqayya', after: 'Tell my brother to sit down and drink something warm.', who: P('Ruqayya', 'رُقَيَّة'), hint: 'Badr\'s sister Ruqayya is inside the clinic.',
      lines: ['From Badr? He worries too much. Tell him I am better.'],
      lessons: [['hudu', 'Ruqayya smiles: calm.'], ['inaya', 'Good care.'], ['raha', 'And rest.']] },
    { place: 'clinic', talk: 'muna', after: 'Clean hall, fresh towels. Now the next patient.', who: P('Muna', 'مُنَى'), hint: 'Muna the nurse is finishing the two tasks.',
      lines: ['The hall is clean and the towels are fresh. Both jobs done.'],
      lessons: [['mumarrid', 'Muna straightens her apron: the nurse.'], ['nazafa', 'Cleanliness first.'], ['sabun', 'Soap,'], ['minshafa', 'and a towel.'], ['musaada', 'Thank you for the help.']] },
  ],
  readyLine: 'The waiting place changed, the message carried, the work finished. A good morning.',
  passedLine: 'Every word of the court. Nayla on Hearth Lane is planning supper for two households.', doneLine: 'Hearth Lane is down the path.',
});

const HEARTH = district({
  trial: 'mountainHearth', label: 'Hearth', readyAction: 'rememberMountainHearth',
  teacher: { ...P('Nayla', 'نَائِلَة'), place: 'hearth-lane', id: 'nayla' },
  intro: ['Two households, one hearth. Tonight we cook for both, and nobody goes without rest.'],
  firstHint: 'Salwa at her door has the first household\'s wishes.',
  steps: [
    { place: 'hearth-lane', talk: 'salwa', after: 'The children are already at the table.', who: P('Salwa', 'سَلْوَى'), hint: 'Salwa at her door has the first household\'s wishes.',
      lines: ['We ate nothing since breakfast. My children are sad.'],
      lessons: [['wajba', 'Salwa counts on her fingers: a meal.'], ['fatur', 'Breakfast was early.'], ['ghadaa', 'There was no lunch.'], ['ashaa', 'Supper is all we hope for.'], ['huzn', 'Sadness.']] },
    { place: 'hearth-lane', talk: 'fawzi', after: 'Four portions, and something left for breakfast. Good planning.', who: P('Fawzi', 'فَوْزِي'), hint: 'Fawzi keeps the store by the hearth.',
      lines: ['There is enough for one big supper. Not two.'],
      lessons: [['takhtit', 'Fawzi taps his head: planning.'], ['hissa', 'A portion.'], ['niyya', 'Our intention is to feed both.'], ['amal', 'There is hope.']],
      ask: { en: 'How does supper reach both households?', options: [{ label: 'Four smaller portions, with time left to rest', right: true }, { label: 'Cook all night and skip rest' }], wrong: 'Nayla said: nobody goes without rest.' },
      end: ['Tell Harun in the kitchen.'] },
    { place: 'hearth-kitchen', talk: 'harun', after: 'The pot is nearly empty. That is how a cook knows it was good.', who: P('Harun', 'هَارُون'), hint: 'Harun the cook is in the hearth kitchen.',
      lines: ['Four portions. Easy. Watch.'],
      lessons: [['qidr', 'Harun lifts the lid of the pot.'], ['milaqa', 'He tastes with a spoon.'], ['waqt', 'And checks the time.']] },
    { place: 'hearth-lane', talk: 'lubna', after: 'Not a crumb left on either side of the table.', who: P('Lubna', 'لُبْنَى'), hint: 'Lubna is carrying the portions and bread to the long table.',
      lines: ['Four portions and warm bread, on the table for both families!'],
      lessons: [['farah', 'The children cheer: joy.']] },
  ],
  readyLine: 'Two households fed, and everyone rested. That is a good hearth.',
  passedLine: 'Every word of the hearth. Nadir at the weather station is worried about tomorrow.', doneLine: 'The weather station is down the path.',
});

const WEATHER = district({
  trial: 'mountainWeather', label: 'Weather', readyAction: 'rememberMountainWeather',
  teacher: { ...P('Nadir', 'نَادِر'), place: 'weather-station', id: 'nadir' },
  intro: ['The old records say one thing, a visitor says another. Tomorrow\'s route depends on who is right.'],
  firstHint: 'Widad in the weather hut keeps the old records.',
  steps: [
    { place: 'weather-hut', talk: 'widad', after: 'The records say a storm. This year the sky disagrees. We will write both down.', who: P('Widad', 'وِدَاد'), hint: 'Widad in the weather hut keeps the old records.',
      lines: ['Every year at this time, a storm. It is written here.'],
      lessons: [['tawaqqu', 'Widad taps the page: the expectation.'], ['asifa', 'A storm.'], ['barq', 'Lightning,'], ['raad', 'thunder.']] },
    { place: 'weather-station', talk: 'husam', after: 'My boots are still drying by the hearth.', who: P('Husam', 'حُسَام'), hint: 'Husam the visitor came up this morning.',
      lines: ['No storm where I came from. Just everything wet.'],
      lessons: [['balal', 'Husam wrings out his sleeve: wetness.'], ['rutuba', 'The air is full of humidity.'], ['saqi', 'There was hoarfrost on the grass at dawn.']] },
    { place: 'weather-station', look: 'upper station', hint: 'Check the rain vessels at the upper station.',
      lines: ['The vessels at the upper station.'],
      lessons: [['miqyas', 'A measuring stick stands in each one.'], ['dhawaban', 'The frost in them is melting.']] },
    { place: 'weather-station', talk: 'bushra', after: 'Both notes went down to the village. The covered route it is.', who: P('Bushra', 'بُشْرَى'), hint: 'Bushra the messenger takes the notes down to the village.',
      lines: ['Two notes for the village. What do they say about tomorrow?'],
      lessons: [['tahdhir', 'Bushra folds the first note: a warning.'], ['himaya', 'Protection.'], ['malja', 'A shelter along the way.']],
      ask: { en: 'Which route for tomorrow?', options: [{ label: 'The covered route, under the cliff', right: true }, { label: 'The open ridge' }], wrong: 'A storm may still come. Choose the covered one.' } },
  ],
  readyLine: 'Two accounts, two stations, one careful plan. That is how we read weather.',
  passedLine: 'Every word of the weather. Basim at the shelter yard has two repairs and not enough planks.', doneLine: 'The shelter yard is down the path.',
});

const SHELTER = district({
  trial: 'mountainShelter', label: 'Shelter', readyAction: 'rememberMountainShelter',
  teacher: { ...P('Basim', 'بَاسِم'), place: 'shelter-yard', id: 'basim' },
  intro: ['Travellers sleep in our two shelters. Both need repairs, and we have only what is in the yard.'],
  firstHint: 'Samir has the first request, by the upper shelter.',
  steps: [
    { place: 'shelter-yard', talk: 'samir', after: 'The roof held all night. We slept like stones.', who: P('Samir', 'سَمِير'), hint: 'Samir has the first request, by the upper shelter.',
      lines: ['Last night the wind kept us awake.'],
      lessons: [['saqf', 'Samir points up: the roof.'], ['dajij', 'Banging all night: noise.'], ['dif', 'We lost all the warmth.']] },
    { place: 'shelter-yard', talk: 'rana', after: 'No more snow under the door.', who: P('Rana', 'رَنَا'), hint: 'Rana has the second request, at the lower shelter.',
      lines: ['Our door lets the snow in.'],
      lessons: [['ataba', 'Rana kicks at the gap: the threshold.'], ['sitar', 'A curtain would help.'], ['battaniya', 'And a blanket,'], ['wisada', 'and a cushion.']] },
    { place: 'shelter-workshop', talk: 'imad', after: 'Four planks, two jobs, nothing wasted.', who: P('Imad', 'عِمَاد'), hint: 'Imad the carpenter is in the shelter workshop.',
      lines: ['Four planks left. Where do they go?'],
      lessons: [['minshar', 'Imad lifts his saw.'], ['tathbit', 'Fixing.'], ['raf', 'Lifting.'], ['haml', 'Carrying.']],
      ask: { en: 'Only four planks. Where first?', options: [{ label: 'The roof first, then the threshold', right: true }, { label: 'All four on the threshold' }], wrong: 'A leaking roof lets the cold into everything.' } },
    { place: 'shelter-yard', talk: 'rahat', after: 'The curtain is up. Feel how still the air is inside.', who: P('Rahat', 'رَاحَت'), hint: 'Rahat is sewing the curtain in the yard.',
      lines: ['The curtain is nearly done. Then we check both shelters.'],
      lessons: [['khiyata', 'Rahat pulls the needle through: sewing.'], ['rabt', 'Tying it in place.'], ['fahs', 'Then an examination of both shelters.'], ['shart', 'On one condition: the roof first.']] },
  ],
  readyLine: 'Roof fixed, threshold sealed, curtain hung. Both shelters are warm again.',
  passedLine: 'Every word of the shelters. Nabil at the pass gate is planning the crossing.', doneLine: 'The pass gate is at the top of the path.',
});

const PASS = district({
  trial: 'mountainPass', label: 'Pass', readyAction: 'rememberMountainPass',
  teacher: { ...P('Nabil', 'نَبِيل'), place: 'pass-gate', id: 'nabil' },
  intro: ['Beyond this gate is the pass, and beyond the pass, the coast. We rehearse the crossing before anyone tries it.'],
  firstHint: 'Sawsan has the plan by the gate.',
  steps: [
    { place: 'pass-gate', talk: 'sawsan', after: 'Three stops, checked and agreed.', who: P('Sawsan', 'سَوْسَن'), hint: 'Sawsan has the plan by the gate.',
      lines: ['Three stops on the way up. Each one tells us something.'],
      lessons: [['tansiq', 'Sawsan spreads her hands: coordination.'], ['tawdih', 'Clarification, so nobody is confused.'], ['khulasa', 'The gist: three stops.']] },
    { place: 'pass-gate', look: 'first station', hint: 'Walk to the first station on the pass road.',
      lines: ['A stone hut marks the first station.'],
      lessons: [['mamarr', 'The pass rises behind it.'], ['marhala', 'The first stage.'], ['mahatta', 'A station to rest.']] },
    { place: 'pass-gate', look: 'the crossing', hint: 'Look at the crossing over the stream.',
      lines: ['Stones across a fast stream.'],
      lessons: [['ubur', 'Crossing.'], ['imkan', 'It is possible today,'], ['ihtimal', 'but if snow melts, the stream will probably rise.']] },
    { place: 'pass-gate', talk: 'mariam', after: 'If it snows, we wait a day. Everyone knows the plan now.', who: P('Mariam', 'مَرْيَم'), hint: 'Mariam the guide is waiting at the gate.',
      lines: ['So, what is the plan?'],
      lessons: [['istilam', 'Mariam takes your notes: receiving.'], ['takid', 'Confirmation.'], ['masuliya', 'The responsibility is shared.'], ['wusul', 'Arrival at the coast,'], ['mustaqbal', 'in the near future.']],
      ask: { en: 'If snow falls tomorrow?', options: [{ label: 'We wait one day, then cross', right: true }, { label: 'We cross anyway' }], wrong: 'The stream would rise. Waiting is safer.' } },
  ],
  readyLine: 'Every stop checked, the plan agreed. The pass is ready for whoever crosses next.',
  passedLine: 'Every word of the pass. Adila is waiting in the scholar\'s house.', doneLine: "Adila is in the scholar's house.",
});

// Villagers who teach the words of Adila's challenge that the errands do not, three at a time.
function villager(who, whoAr, words, idle) {
  const W = P(who, whoAr);
  return (o) => {
    const w = o.words || {};
    const left = words.filter(([id]) => !w[id]?.taughtAt).slice(0, 3);
    if (!left.length) return [{ kind: 'line', ...W, en: idle }];
    return [...left.map(([word, intro]) => ({ kind: 'lesson', ...W, word, context: 'mountainMaster', intro })),
      ...(words.filter(([id]) => !w[id]?.taughtAt).length > 3 ? [{ kind: 'line', ...W, en: 'Come back, there is more.' }] : [])];
  };
}
const VILLAGERS = {
  'rest-house': { talk: { hana: villager('Hana', 'هَنَاء', [['usaaid', 'Hana takes your coat: I help.'], ['ghurfa', 'Your room is upstairs.'], ['maa', 'Water by the bed.'], ['artah', 'Sit. I rest, you rest.'], ['qabl', 'Eat before you sleep,'], ['baad', 'and walk after.']], 'Rest well. The mountain will still be there tomorrow.') } },
  'healer-court': { talk: { samar: villager('Samar', 'سَمَر', [['nabta', 'Samar touches a herb: a plant.'], ['tanaffus', 'Its smell helps breathing.'], ['sadr', 'Good for the chest.'], ['nabd', 'She presses two fingers to her wrist: the pulse.'], ['humma', 'A fever makes it race.']], 'Every plant in this garden has a job.') } },
  clinic: { talk: { latifa: villager('Latifa', 'لَطِيفَة', [['udhun', 'Latifa points to the chart: the ear.'], ['aynEye', 'The eye.'], ['sinn', 'A tooth.'], ['isaba', 'An injury.'], ['jurh', 'A wound.'], ['dimad', 'A bandage.']], 'I learned all this waiting for my brother.') } },
  'hearth-lane': { talk: {
    rashid: villager('Rashid', 'رَاشِد', [['tahin', 'Rashid shows his floury hands: flour.'], ['ajin', 'Dough.'], ['sabr', 'Then patience while it rises.'], ['mawqid', 'Baked on the hearth.'], ['hatab', 'Firewood.'], ['nuas', 'The warmth makes you drowsy,'], ['yaqaza', 'but the smell keeps you awake.']], 'Bread first, everything else after.'),
    khadija: villager('Khadija', 'خَدِيجَة', [['maida', 'Khadija smooths the long table: the dining table.'], ['mandil', 'A tablecloth.'], ['tabaq', 'A plate for each.'], ['mighrafa', 'The ladle for the stew.'], ['diyafa', 'Hospitality: the guest is served first.']], 'A table set properly is half the meal.'),
  } },
  'weather-station': { talk: { aziz: villager('Aziz', 'عَزِيز', [['rasd', 'Aziz squints at the sky: an observation.'], ['shams', 'The sun,'], ['samaa', 'the sky,'], ['matar', 'and rain coming.'], ['shamal', 'From the north,'], ['janub', 'heading south.'], ['jiha', 'Note the direction,'], ['masafa', 'the distance,'], ['aman', 'and you will be safe.']], 'The sky tells you everything, if you look.') } },
  'shelter-workshop': { talk: { lamia: villager('Lamia', 'لَمْيَاء', [['mitraqa', 'Lamia hands you a hammer.'], ['mismar', 'A nail.'], ['lawh', 'A plank.'], ['khashab', 'Good wood.'], ['daf', 'Push it flush.'], ['shaqq', 'Check for a crack.'], ['qufl', 'Then the lock.'], ['ikhtibar', 'And a test: does it hold?']], 'Measure twice, cut once.') } },
  'shelter-yard': { talk: { nuha: villager('Nuha', 'نُهَى', [['firash', 'Nuha airs a mattress.'], ['hasir', 'A mat under it.'], ['tayya', 'Fold the blanket,'], ['hafa', 'edge to edge.'], ['ibra', 'A needle,'], ['ruqaa', 'for a patch.'], ['matana', 'Sturdiness matters.'], ['jidar', 'Check the wall,'], ['fath', 'the opening,'], ['sukun', 'and then, quiet.']], 'A good shelter is a quiet one.') } },
  'pass-gate': { talk: {
    salim: villager('Salim', 'سَلِيم', [['muhimma', 'Salim taps his list: the mission.'], ['tawzi', 'The distribution of loads.'], ['hudur', 'Attendance: who is coming.'], ['mubadara', 'Initiative, if something changes.'], ['qafila', 'We travel as a caravan.'], ['ikhtiyar', 'Each one has a choice of route,'], ['ajal', 'but a deadline,'], ['mudda', 'and a duration.']], 'Lists keep people alive on the pass.'),
    iyad: villager('Iyad', 'إِيَاد', [['miad', 'Iyad unrolls a sheet: the schedule.'], ['jadwal', 'A timetable for each stage.'], ['sabab', 'Every stop has a reason,'], ['natija', 'and a result.'], ['qaida', 'One rule:'], ['hadaf', 'the goal is everyone arriving.'], ['iltizam', 'That is our commitment.'], ['khutta', 'That is the plan.']], 'I guide the next group across. Maybe you, one day.'),
    ruba: villager('Ruba', 'رُبَى', [['madkhal', 'Ruba points at the gate: the entrance.'], ['dukhul', 'Entering,'], ['makhraj', 'the exit on the far side,'], ['khuruj', 'going out.'], ['suud', 'Climbing'], ['maabar', 'to the crossing point.'], ['fajr', 'Leave at dawn,'], ['ghurub', 'arrive before sunset.'], ['sijill', 'Sign the register,'], ['ithbat', 'as proof you went,'], ['ruju', 'and again on your return.'], ['khabar', 'Send a report,'], ['tasheeh', 'with any correction.']], 'Sign in, sign out. That is the rule of the gate.'),
  } },
};

const ADILA = { who: 'Adila', whoAr: 'عَادِلَة' };
const MASTER = NATIVE_TRIALS.mountainMaster;
function adila(o) {
  const f = o.facts || {};
  if (!f.mountainPassPassed) return [{ kind: 'line', ...ADILA, en: 'When the pass is ready, come and see me.' }];
  if (f.mountainMasterPassed) return [{ kind: 'line', ...ADILA, en: 'Your sixth manuscript page. The pass leads down to the coast.' }];
  const w = o.words || {};
  const teach = MASTER.words.filter((id) => w[id]?.heardAt && !w[id]?.taughtAt).slice(0, 3);
  if (teach.length) return [{ kind: 'line', ...ADILA, en: 'Words of the mountain you have met but not learned. Let me teach them.' }, ...teach.map((id) => ({ kind: 'lesson', ...ADILA, word: id, context: 'mountainMaster', intro: `Adila writes the word for ${WORDS[id]?.en}.` }))];
  const p = openingProgress(o, Date.now(), MASTER);
  if (!p.ready) return [{ kind: 'line', ...ADILA, en: `You know ${p.taught} of the mountain's ${p.total} words, and ${p.strong} are strong. The villagers can teach you the rest. When every one is strong, take my challenge.` }];
  const run = (calm) => [{ kind: 'do', run: () => {
    store.dispatch(leaveOpeningTrial());
    store.dispatch(startOpeningTrial({ at: Date.now(), token: crypto.randomUUID(), calm, words: [...MASTER.words].sort(() => Math.random() - 0.5), district: 'mountainMaster' }));
    const t = store.getState().opening.trial;
    if (t?.status !== 'active') return [{ kind: 'line', ...ADILA, en: 'Not today.' }];
    return [...t.words.map((id, i) => ({ kind: 'quiz', ...ADILA, word: id, trial: true, counter: `${i + 1} / ${t.words.length}` })),
      { kind: 'do', run: () => [{ kind: 'line', ...ADILA, en: store.getState().opening.trial?.status === 'passed' ? 'Every word of the mountain. This sixth manuscript page is yours.' : 'Not yet, and nothing is lost. Your reviews will bring the words back.' }] }];
  } }];
  return [{ kind: 'ask', ...ADILA, en: 'Every word of the mountain. Are you ready?', options: [
    { key: 'go', label: 'Yes', then: () => run(false) }, { key: 'calm', label: 'Yes, with no timer', then: () => run(true) }, { key: 'later', label: 'Not yet' }] }];
}

function merge(...parts) {
  const out = {};
  for (const part of parts) for (const [place, kinds] of Object.entries(part)) for (const [type, fns] of Object.entries(kinds)) Object.assign(((out[place] ??= {})[type] ??= {}), fns);
  return out;
}
export const MOUNTAIN_STORY = merge(ARRIVAL, HEALER, HEARTH, WEATHER, SHELTER, PASS, VILLAGERS, { 'scholar-house': { talk: { adila } } });
