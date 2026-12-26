import { store } from '../../store/store.js';
import { startOpeningTrial, leaveOpeningTrial } from '../../store/slices/openingSlice.js';
import { WORDS, openingProgress } from '../../data/opening/learning.js';
import { NATIVE_TRIALS } from '../../data/oasis/districtTrials.js';
import { district } from './district.js';
import { burhanReply } from '../bookshelf/campCard.js';

// The Bedouin Camp, the fifth world, kept from Codex's six Camp districts (campWelcome, campHerds,
// campWeavers, campStories, campStars, campDeparture) and Sufyan's world challenge in the council tent.
// Each errand follows Codex's story message for its trial.
const P = (who, whoAr) => ({ who, whoAr });

const WELCOME = district({
  trial: 'campWelcome', label: 'Camp welcome', readyAction: 'rememberBedouinWelcome',
  teacher: { ...P('Sahm', 'سَهْم'), place: 'camp-arrival', id: 'sahm' },
  intro: ['Peace be upon you, and welcome to the camp. I am the host here. Every guest is looked after.', 'A traveller came in this morning, tired from the road. Will you help me welcome her?'],
  introLessons: [['mudif', 'Sahm puts a hand on his chest: the host.'], ['dayf', 'He nods towards the road: a guest.'], ['zaair', 'A visitor.'], ['wasf', 'Listen to my description: a long blue scarf. Find her.']],
  firstHint: 'The traveller in the long blue scarf is resting by the well.',
  steps: [
    { place: 'camp-arrival', talk: 'rania', who: P('Rania', 'رَانِيَا'), hint: 'The traveller in the long blue scarf is resting by the well.',
      lines: ['Hello. Forgive me, I have walked since dawn.'],
      lessons: [['musafir', 'Rania points down the road behind her: a traveller.'], ['mutab', 'She sinks onto the well step: tired.'], ['wishah', 'She pulls her scarf from her face.'], ['tawil', 'It is long, and dusty.'], ['color_blue', 'And blue.'], ['ism', 'My name is Rania.']],
      ask: { en: 'What do you say to her?', options: [{ label: 'Be our guest. Sahm has a tent ready for you.', right: true }, { label: 'The road is that way.' }], wrong: 'Rania looks at the road and sighs. Try again, kindly.' },
      end: ['A guest tent? But the sun is so hot. Is there shade?'] },
    { place: 'maker-tent', talk: 'qudama', after: "The new shade is up. Long pole, high cloth.", who: P('Qudama', 'قُدَامَة'), hint: 'Qudama in the maker\'s tent puts up the shades.',
      lines: ['Not now, I am in the middle of something. Oh, it is for Sahm\'s guest? Then it cannot wait.'],
      lessons: [['mashghul', 'Qudama shows his hands full of rope: busy.'], ['qadim', 'He kicks a faded cloth: this shade is old.'], ['jadid', 'He unrolls a bright one: this one is new.'], ['qasir', 'He holds up a stubby pole: short.']],
      ask: { en: 'Which pole holds the new shade up high?', options: [{ label: 'The long pole', right: true }, { label: 'The short pole' }], wrong: 'With the short pole, the shade sits on her head.' },
      end: ['Done. Go and tell her the shade is up.'] },
    { place: 'camp-arrival', talk: 'rania2', after: "Rested and ready. Sahm's camp is everything travellers say.", who: P('Rania', 'رَانِيَا'), hint: 'Rania is waiting under the new shade by the guest tent.',
      lines: ['Shade, water, quiet. You are all so kind.'],
      lessons: [['hadi', 'Rania closes her eyes: quiet.'], ['latif', 'Kind.'], ['mustaid', 'Rested, she stands: ready. Tell Sahm I have arrived.']] },
  ],
  find: { khayma: 'at the guest tent', color_red: 'on the woven tent wall', color_green: 'at the acacia', ism: 'on the welcome post' },
  readyLine: 'A guest welcomed, shaded and rested. That is the whole of hospitality.',
  passedLine: 'Every word of the welcome. Rafi at the herd gate is choosing the camels for the journey.', doneLine: 'The herd gate is south, down Tent Lane.',
});

const HERDS = district({
  trial: 'campHerds', label: 'Herds', readyAction: 'rememberBedouinHerds',
  teacher: { ...P('Rafi', 'رَافِع'), place: 'herd-gate', id: 'rafi' },
  intro: ['The camp leaves soon, and only one group of camels goes with it. I chose them this morning, then the whole herd wandered off.'],
  introLessons: [['qati', 'Rafi sweeps his arm across the plain: the herd.'], ['majmua', 'He draws a ring in the sand: one group.']],
  firstHint: 'Sahla at the marked bays knows the mark I gave them.',
  steps: [
    { place: 'herd-gate', talk: 'sahla', after: "The triangle group, three corners. You will not forget it now.", who: P('Sahla', 'سَهْلَة'), hint: 'Sahla at the marked bays knows the mark Rafi gave them.',
      lines: ['Every group has its own mark, painted on the bay post.'],
      lessons: [['alama', 'Sahla taps a painted post: a mark.'], ['muthallath', 'This one is a triangle.'], ['murabba', 'That one is a square.'], ['mutashabih', 'These two marks look alike: similar.'], ['mukhtalif', 'Those two do not: different.']],
      ask: { en: 'Rafi\'s chosen group has three corners on its mark. Which is it?', options: [{ label: 'The triangle', right: true }, { label: 'The square' }], wrong: 'Count the corners again.' },
      end: ['The triangle group. Ask Anis where they went. He feeds them.'] },
    { place: 'supply-tent', talk: 'anis', after: "Follow the line of stones. It has never lied to a herder yet.", who: P('Anis', 'أَنِيس'), hint: 'Anis in the supply tent feeds the camels.',
      lines: ['The triangle group? They went for the far grazing, past the line of stones.'],
      lessons: [['raai', 'Anis points to the herders on the ridge: a herder.'], ['baeed', 'The far grazing: far.'], ['qareeb', 'Not the near one.'], ['khatt', 'Follow the line of stones.'], ['jiha', 'In that direction.'], ['atbau', 'Anis mimes it: I follow.']],
      end: ['Take this water bag for them. Go on, follow the line.'] },
    { place: 'herd-gate', look: 'triangle group', hint: 'Follow the line of stones to the far grazing.',
      lines: ['Five camels with a triangle on their bay rope, lying in the shade.'],
      lessons: [['jamal', 'A camel lifts its head.'], ['sakhra', 'They rest beside a big rock,'], ['khalf', 'behind it,'], ['shajara', 'next to a tree,'], ['zill', 'in its shade.']] },
  ],
  find: { maa: 'at the trough', color_green: 'in the grazing' },
  readyLine: 'Found, all five, behind the rock in the shade. My chosen group is ready.',
  passedLine: 'Every mark and every word. Munim at the Weavers court needs cloth for the journey.', doneLine: 'The Weavers court is east.',
});

const WEAVERS = district({
  trial: 'campWeavers', label: 'Weavers', readyAction: 'rememberBedouinWeavers',
  teacher: { ...P('Munim', 'مُنْعِم'), place: 'weavers-court', id: 'munim' },
  intro: ['A new tent wall for the journey. Haniya weaves, Sundus dyes, and I keep them agreeing.'],
  introLessons: [['qumash', 'Munim lifts a finished length: cloth.'], ['tasmeem', 'He shows you a sketch of lines and squares: the design.']],
  firstHint: 'Haniya at her loom in the loom tent decides the material.',
  steps: [
    { place: 'loom-tent', talk: 'haniya', after: "Thick wool for the wind. The loom is already humming.", who: P('Haniya', 'هَانِيَة'), hint: 'Haniya at her loom in the loom tent decides the material.',
      lines: ['Feel these two. Which one keeps out a desert wind?'],
      lessons: [['nawl', 'Haniya pats the frame: my loom.'], ['suf', 'Goat wool.'], ['qutn', 'Cotton.'], ['khashin', 'The wool is rough.'], ['naaim', 'The cotton is smooth.'], ['sameek', 'The wool is thick,'], ['raqeeq', 'the cotton thin.']],
      ask: { en: 'Which is right for a tent wall?', options: [{ label: 'The thick, rough wool', right: true }, { label: 'The thin, smooth cotton' }], wrong: 'Thin cotton lets the wind straight through.' },
      end: ['Wool it is. Now Sundus must dye the thread.'] },
    { place: 'dye-tent', talk: 'sundus', after: "More red than blue. My hands will be pink for a week.", who: P('Sundus', 'سُنْدُس'), hint: 'Sundus in the dye tent dyes the thread.',
      lines: ['The design has red lines and blue squares. How much of each?'],
      lessons: [['sibgh', 'Sundus stirs a pot: dye.'], ['khayt', 'She lifts out a dripping thread.'], ['akthar', 'More red,'], ['aqall', 'less blue.']],
      ask: { en: 'The design is mostly lines. So which needs more thread?', options: [{ label: 'More red, less blue', right: true }, { label: 'More blue, less red' }], wrong: 'The lines are red. Look at the sketch again.' },
      end: ['Then the threads go to Haniya. Come back to the court when the cloth is done.'] },
    { place: 'weavers-court', look: 'finished cloth', hint: 'The finished cloth hangs on the frame in the court.',
      lines: ['The new tent wall hangs on the frame.'],
      lessons: [['arid', 'It is wide,'], ['dayyiq', 'with a narrow border,'], ['tawil', 'and long enough for the whole tent.']] },
  ],
  find: { color_red: 'on the dye lines', color_blue: 'on the dye lines', murabba: 'on the pattern board', khatt: 'on the pattern board' },
  readyLine: 'Thick wool, more red than blue, wide and long. Exactly the design.',
  passedLine: 'Every thread of it. Husam at the story circle has two accounts that do not agree.', doneLine: 'The story circle is north.',
});

const STORIES = district({
  trial: 'campStories', label: 'Stories', readyAction: 'rememberBedouinStories',
  teacher: { ...P('Husam', 'حُسَام'), place: 'story-circle', id: 'husam' },
  intro: ['Every evening we tell what happened that day, and Burhan writes it down. Tonight two people tell the cloth story differently.'],
  introLessons: [['hikaya', 'Husam gestures round the fire: a story.'], ['rawi', 'The one who tells it: the narrator.']],
  firstHint: 'Yusra by the fire will tell her account first.',
  steps: [
    { place: 'story-circle', talk: 'yusra', after: "I saw what I saw. But Arwa remembered the detail.", who: P('Yusra', 'يُسْرَى'), hint: 'Yusra by the fire will tell her account first.',
      lines: ['I saw it with my own eyes. Sundus made the red cloth, so it is hers.'],
      lessons: [['shahid', 'Yusra raises her hand: I am a witness.'], ['qawl', 'That is my statement.'], ['hadath', 'The event: the red cloth was made today.']],
      end: ['Ask Arwa if you do not believe me.'] },
    { place: 'story-circle', talk: 'arwa', after: "Haniya wove it. A story is only as good as its details.", who: P('Arwa', 'أَرْوَى'), hint: 'Arwa on the far bench saw it too.',
      lines: ['I remember it differently. Sundus dyed the thread, but Haniya wove the cloth on her loom.'],
      lessons: [['dhikra', 'Arwa taps her forehead: my memory.'], ['tafsil', 'One detail matters: who wove it.'], ['sahib', 'The owner of a cloth is the one who wove it.']],
      ask: { en: 'Whose is the red cloth?', options: [{ label: 'Haniya\'s. She wove it, and Sundus dyed the thread.', right: true }, { label: 'Sundus\'s. She made all of it.' }], wrong: 'Listen to the detail again: who sat at the loom?' },
      end: ['Tell Burhan, so the record is right.'] },
    { place: 'record-tent', talk: 'burhan', after: "The record is corrected. The old line is still there, crossed out neatly.", who: P('Burhan', 'بُرْهَان'), hint: 'Burhan in the record tent keeps the shared record.',
      lines: ['Haniya wove it, Sundus dyed it. Let me fix the line.'],
      lessons: [['tasheeh', 'Burhan crosses out a line and writes above it: a correction.'], ['sahih', 'Now it is correct.'], ['maana', 'He reads it back, so the meaning is plain.']] },
  ],
  find: { wasf: 'on the record board' },
  readyLine: 'Both accounts heard, the detail found, the record corrected. That is how a story stays true.',
  passedLine: 'Every word, rightly told. Nafisa on the watch ground is charting the road ahead.', doneLine: 'The watch ground is up the ridge path.',
});

// Keep Burhan's correction and lessons ahead of any invitation from Widad's table.
const record = STORIES['record-tent'].talk;
const correction = record.burhan;
record.burhan = (o, storage) => {
  const first = correction(o);
  if (first?.some((step) => step.kind !== 'line') || o.trial?.status === 'active') return first;
  const last = burhanReply(storage);
  return last ? [...(first || []), last] : first;
};

const STARS = district({
  trial: 'campStars', label: 'Stars', readyAction: 'rememberBedouinStars',
  teacher: { ...P('Nafisa', 'نَفِيسَة'), place: 'watch-ground', id: 'nafisa' },
  intro: ['From up here we check the road before the camp moves. Three stops along the ridge, then we fix the chart.'],
  introLessons: [['rasd', 'Nafisa shades her eyes: an observation.'], ['murshid', 'Mahdi is our guide. He walks the stops with you.']],
  firstHint: 'The first stop is on the hill top, at the cairn.',
  steps: [
    { place: 'watch-ground', look: 'first stop', hint: 'The first stop is on the hill top, at the cairn.',
      lines: ['From the cairn you can see the whole road west.'],
      lessons: [['tall', 'You stand on a hill.'], ['munhadar', 'A slope runs down below you.'], ['manzhar', 'What a view.'], ['ufuq', 'Far off, the horizon.']] },
    { place: 'watch-ground', look: 'second stop', hint: 'The second stop is at the peak marker.',
      lines: ['From the peak, the road drops into a valley.'],
      lessons: [['qimma', 'The peak.'], ['wadi', 'The valley below.'], ['masar', 'The path winds through it.'], ['mawqi', 'Mark our position on the chart.']] },
    { place: 'watch-ground', look: 'third stop', hint: 'The third stop is the night watch, by the lamp.',
      lines: ['Night falls while you wait at the lamp.'],
      lessons: [['layl', 'Night.'], ['samaa', 'The sky clears,'], ['najm', 'and one bright star comes out.'], ['daw', 'Its light is steady.'], ['sahab', 'The clouds have gone south.']] },
    { place: 'chart-tent', talk: 'siham', after: "The valley lies west. The chart is right now.", who: P('Siham', 'سِهَام'), hint: 'Siham in the chart tent keeps the road chart.',
      lines: ['Our chart puts the valley on the wrong side. Tell me what you saw.'],
      lessons: [['shamal', 'Siham marks the top of the chart: north.'], ['janub', 'South.'], ['sharq', 'East, where the sun rises.'], ['gharb', 'West, where it sets.']],
      ask: { en: 'The bright star that does not move. Where does it stand?', options: [{ label: 'In the north', right: true }, { label: 'In the south' }], wrong: 'The guiding star is always the same way. Try again.' },
      end: ['Then the valley lies west, past the hill. The chart is right now. Tell Nafisa.'] },
  ],
  find: { jiha: 'on the chart table' },
  readyLine: 'Three stops, one night, one corrected chart. The road is clear.',
  passedLine: 'Every star and every direction. Aziza at the departure circle is loading the camels.', doneLine: 'The departure circle is north of the camp.',
});

const DEPARTURE = district({
  trial: 'campDeparture', label: 'Departure', readyAction: 'rememberBedouinDeparture',
  teacher: { ...P('Aziza', 'عَزِيزَة'), place: 'departure-circle', id: 'aziza' },
  intro: ['The camp leaves soon. Everything that goes must be packed, loaded and agreed.'],
  introLessons: [['rahil', 'Aziza looks towards the road: our departure.'], ['rihla', 'A long journey.'], ['istidad', 'So: preparation.']],
  firstHint: 'The two bundles by the camels need dividing and loading.',
  steps: [
    { place: 'departure-circle', look: 'bundles', hint: 'The two bundles by the camels need dividing and loading.',
      lines: ['Two big bundles, and two camels kneeling beside them.'],
      lessons: [['huzma', 'A bundle.'], ['kis', 'Bags inside it.'], ['habl', 'Tied with rope.'], ['tahmil', 'Loading.']],
      ask: { en: 'How do you load them?', options: [{ label: 'One bundle on each camel', right: true }, { label: 'Both bundles on one camel' }], wrong: 'That camel will not stand up. Try again.' },
      end: ['Murad, your companion for the road, will check the loads.'] },
    { place: 'departure-circle', talk: 'murad', after: "Both loads tight. I will be at your side on the road.", who: P('Murad', 'مُرَاد'), hint: 'Murad by the camels checks the loads.',
      lines: ['Both loads tight. We are ready. But Nuha came by: the plan has changed.'],
      lessons: [['rafiq', 'Murad bumps your shoulder: companion.'], ['jahiz', 'Everything is ready.'], ['wijha', 'Our destination is the coast,'], ['masafa', 'a long distance away.']],
      end: ['Nuha is in the council tent. Go and hear it.'] },
    { place: 'council-tent', talk: 'nuha', after: "Tomorrow, after dawn. The council has spoken.", who: P('Nuha', 'نُهَى'), hint: 'Nuha in the council tent has the changed plan.',
      lines: ['Clouds on the coast road. The council has talked it over.'],
      lessons: [['majlis', 'Nuha gestures to the circle of cushions: the council.'], ['qarar', 'Its decision:'], ['takhir', 'a delay,'], ['ghadan', 'we leave tomorrow,'], ['mawid', 'at the appointed time, after dawn.'], ['ittifaq', 'Everyone agrees: an agreement.'], ['khutta', 'That is the new plan.'], ['risala', 'Take this message to Hafsa.']] },
    { place: 'departure-circle', talk: 'hafsa', after: "Tomorrow, together. I keep my promises.", who: P('Hafsa', 'حَفْصَة'), hint: 'Hafsa by the fire is waiting for the council\'s message.',
      lines: ['A message from the council? Tell me.'],
      ask: { en: 'When does the camp leave?', options: [{ label: 'Tomorrow, after dawn', right: true }, { label: 'Tonight, straight away' }], wrong: 'That was the old plan. What did Nuha say?' },
      lessons: [['waad', 'Hafsa takes your hand: a promise. Tomorrow, together.']],
      end: ['Tell Aziza I will be ready.'] },
  ],
  readyLine: 'Loaded, checked, delayed and agreed. Now we leave together.',
  passedLine: 'Every word of the departure. Sufyan in the council tent is waiting for you.', doneLine: 'Sufyan is in the council tent.',
});
const SUFYAN = { who: 'Sufyan', whoAr: 'سُفْيَان' };
const MASTER = NATIVE_TRIALS.campMaster;
function sufyan(o) {
  const f = o.facts || {};
  if (!f.campDeparturePassed) return [{ kind: 'line', ...SUFYAN, en: 'When the camp is ready to leave, come and sit with me.' }];
  if (f.campMasterPassed) return [{ kind: 'line', ...SUFYAN, en: 'Your fifth manuscript page. The road west climbs to the mountains.' }];
  const w = o.words || {};
  const teach = MASTER.words.filter((id) => w[id]?.heardAt && !w[id]?.taughtAt).slice(0, 3);
  if (teach.length) return [{ kind: 'line', ...SUFYAN, en: 'Words of the camp you have met but not learned. Let me teach them.' }, ...teach.map((id) => ({ kind: 'lesson', ...SUFYAN, word: id, context: 'campMaster', intro: `Sufyan writes the word for ${WORDS[id]?.en}.` }))];
  const p = openingProgress(o, Date.now(), MASTER);
  if (!p.ready) return [{ kind: 'line', ...SUFYAN, en: `You know ${p.taught} of the camp's ${p.total} words, and ${p.strong} are strong. When every one is strong, take my challenge.` }];
  const run = (calm) => [{ kind: 'do', run: () => {
    store.dispatch(leaveOpeningTrial());
    store.dispatch(startOpeningTrial({ at: Date.now(), token: crypto.randomUUID(), calm, words: [...MASTER.words].sort(() => Math.random() - 0.5), district: 'campMaster' }));
    const t = store.getState().opening.trial;
    if (t?.status !== 'active') return [{ kind: 'line', ...SUFYAN, en: 'Not today.' }];
    return [...t.words.map((id, i) => ({ kind: 'quiz', ...SUFYAN, word: id, trial: true, counter: `${i + 1} / ${t.words.length}` })),
      { kind: 'do', run: () => [{ kind: 'line', ...SUFYAN, en: store.getState().opening.trial?.status === 'passed' ? 'Every word of the camp. This fifth manuscript page is yours.' : 'Not yet, and nothing is lost. Your reviews will bring the words back.' }] }];
  } }];
  return [{ kind: 'ask', ...SUFYAN, en: 'Every word of the camp. Are you ready?', options: [
    { key: 'go', label: 'Yes', then: () => run(false) }, { key: 'calm', label: 'Yes, with no timer', then: () => run(true) }, { key: 'later', label: 'Not yet' }] }];
}

function merge(...parts) {
  const out = {};
  for (const part of parts) for (const [place, kinds] of Object.entries(part)) for (const [type, fns] of Object.entries(kinds)) Object.assign(((out[place] ??= {})[type] ??= {}), fns);
  return out;
}
export const CAMP_STORY = merge(WELCOME, HERDS, WEAVERS, STORIES, STARS, DEPARTURE, { 'council-tent': { talk: { sufyan } } });
