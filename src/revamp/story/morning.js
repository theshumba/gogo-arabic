// Replaceable connective scenes. No new Arabic recordings or accreditation implied.
import { challengeLabel } from './resume.js';
import { store } from '../../store/store.js';
import { setOpeningFact } from '../../store/slices/openingSlice.js';
import { WORDS, openingDueWords } from '../../data/opening/learning.js';
import { districtHint } from './district.js';
import { WORLDS } from '../atlas.js';
import { trades, progress, workDone } from './work.js';
import { MANUSCRIPT_PAGES } from './manuscript.js';

export const remember = (id) => ({ kind: 'run', run: () => store.dispatch(setOpeningFact(id)) });
const line = (who, en) => ({ kind: 'line', who, en });
const travel = (to, x, y, dir) => ({ kind: 'travel', to, at: { x, y, dir } });
export const backToLane = () => travel('village-corner', 4, 12, 'up');
const toSpring = () => [remember('springVisit'), travel('spring', 37, 15, 'up')];
const promise = 'Ask Fatima to set a loaf aside for Khadija.';

export function nextMorning(o, place) {
  const f = o?.facts || {};
  if (o?.trial?.status === 'active') return challengeLabel(o.trial);
  if (f.boundManuscript) {
    const host = trades.find((t) => t.to === place && progress(o, t) < 9);
    if (host)
      return (
        'Speak to ' +
        host.who +
        (progress(o, host) % 3 ? ' to finish the order.' : ' for the next order.')
      );
    if (workDone(o) === 18) return 'All 18 orders are in the books. Visit Mum or revisit a trade.';
    return 'Open Work to visit a trade or take your book home to Mum.';
  }
  if (!f.errand)
    return place === 'bedroom'
      ? 'Take the stairs on the right. Mum is downstairs.'
      : 'Speak to Mum by the fire.';
  if (f.promisedLoaf && !f.reservedLoaf) return promise;
  if (!f.bread) return 'Follow the queue to Fatima’s striped awning.';
  if (!f.delivered) return 'Take the warm loaf to Mum at the hearth.';
  if (f.reservedLoaf && !f.toldKhadija) return 'Tell Khadija by the washing line her loaf is safe.';
  if (place === 'spring-cave')
    return f.springFlowing
      ? 'Go through the falls to Khadija.'
      : 'Look for loose stones on the right.';
  if (place === 'spring' && !f.gaveWater && !f.springPassed)
    return f.springFlowing
      ? 'Bring the water back to Khadija by the herbs.'
      : f.metKhadija
        ? 'Follow the stepping stones. Ask Khadija to repeat if you need help.'
        : 'Speak to Khadija by the herb beds.';
  if (f.springFlowing && !f.gaveWater && !f.springPassed)
    return 'Take the water to Khadija at the Spring.';
  if (f.gaveWater && !f.guidedSami && !f.roadOpen)
    return 'Find Sami between the washing line and the well.';
  if (!f.springFlowing && !f.roadOpen)
    return 'Meet Khadija at the washing line to visit the Spring.';
  if (!f.roadOpen) return 'Bring village words to Shaykh Tariq under the striped canopy.';
  if (!f.grovesPassed) return 'Follow the north road to Omar in the groves.';
  if (!f.springPassed) return 'Visit Khadija for the Spring trial.';
  const next = MANUSCRIPT_PAGES.find((page) => !f[page.fact]);
  if (next) {
    const world = WORLDS[next.n - 1];
    const district = world.districts.find((d) => !f[d.fact]);
    if (district) {
      if (district.id === 'binders' && f.metRafiq) {
        if (!f.gotPages) return 'Collect the marked pages from Nasma in the paper store.';
        if (!f.driedPages) return 'Take the damp pages to Muna in the drying room.';
        if (!f.boundBook) return 'Bring the dry pages to Farid in the binding workshop.';
        if (!f.bindersReady) return 'Show Rafiq the bound book in the yard.';
        return 'Go back to Farid for the binders’ trial.';
      }
      if (district.id === 'script' && f.metTasnim) {
        if (!f.notesWritten) return 'Find Najwa at the letter workshop.';
        if (!f.studiedAgreement) return 'See Yusra in the vowel room.';
      }
      if (district.id === 'archives' && f.metLatif) {
        if (!f.dateRestored) return 'Mend the torn document in the archive hall.';
        if (!f.accountsFiled) return 'File the two accounts in the archive hall.';
        if (!f.sealsMatched) return 'Match the seals in the archive hall.';
        if (!f.recordsStudied) return 'Read the short records in the archive hall.';
      }
      const teachers = {
        souk: 'Hassan',
        scholars: 'Ibrahim',
        caravan: 'Captain Rashid',
        libraryEntrance: 'Huda',
        binders: 'Rafiq',
        catalogue: 'Dima',
        script: 'Tasnim',
        observatory: 'Hani',
        archives: 'Latif',
      };
      const hint =
        districtHint(district.fact, o) || 'Find ' + (teachers[district.id] || 'the teacher') + '.';
      return world.en + ' · ' + district.en + '. ' + hint;
    }
  }
  return next
    ? `Find ${next.who} in the ${next.short} for page ${next.n}.`
    : 'Visit Sakina in the manuscript hall.';
}

export function washingLine(o) {
  const f = o.facts;
  const steps = [];
  if (!f.errand) return [line('Khadija', 'Your mum was calling you. Best go back inside.')];
  if (f.reservedLoaf && !f.toldKhadija) {
    steps.push(
      line(
        'Khadija',
        'She saved me one? Then I can finish here without racing back to that queue.'
      ),
      remember('toldKhadija')
    );
  }
  if (!f.delivered) {
    if (!f.promisedLoaf && !f.bread)
      return [
        line(
          'Khadija',
          'Can you smell the bread? By the time I hang the last sheet, Fatima will have sold the lot.'
        ),
        {
          kind: 'ask',
          en: 'Save a place for Khadija?',
          options: [
            {
              key: 'promise',
              label: 'I’ll ask her to keep a loaf.',
              then: () => [
                remember('promisedLoaf'),
                line('Khadija', 'One for me. Just ask Fatima after you get yours.'),
              ],
            },
            { key: 'leave', label: 'I need to get home.' },
          ],
        },
      ];
    return [
      ...steps,
      line(
        'Khadija',
        f.promisedLoaf && !f.reservedLoaf
          ? 'A loaf for me too, if you can.'
          : 'Get that bread home while it’s still warm.'
      ),
    ];
  }
  if (f.springFlowing)
    steps.push(
      line(
        'Khadija',
        f.toldKhadija
          ? 'You saved my breakfast. Now you’ve saved my plants. Listen to that wheel!'
          : 'I can hear the wheel from here. Sami is looking for his things.'
      )
    );
  else
    steps.push(
      line(
        'Khadija',
        'The wheel has stopped. I’m taking the short path up to my plants. Will you come?'
      )
    );
  return [
    ...steps,
    {
      kind: 'ask',
      en: 'Walk with Khadija?',
      options: [
        { key: 'spring', label: 'To the Spring', then: toSpring },
        { key: 'stay', label: 'Stay in the village' },
      ],
    },
  ];
}

export function reserveLoaf() {
  return [
    line('Fatima', 'And for Khadija? I can put something aside.'),
    {
      kind: 'choice',
      step: {
        en: 'Which one did you promise?',
        activity: 'bakery.reserve',
        options: ['maa', 'khubz'].map((id) => ({
          key: id,
          ar: WORDS[id].ar,
          tr: WORDS[id].tr,
          voice: id,
          correct: id === 'khubz',
          gentle: 'Water? She has a whole bucket. What did she smell?',
        })),
      },
    },
    remember('reservedLoaf'),
    line('Fatima', 'I’ll put her loaf on the top shelf. Tell her when you see her.'),
  ];
}

export function guide(o) {
  const f = o.facts;
  if (!f.gaveWater)
    return [
      line('Sami', 'The wheel used to splash me all the way over here. Ask Khadija what happened.'),
    ];
  if (f.guidedSami) {
    if (openingDueWords(o).includes('khubz'))
      return [
        {
          kind: 'quiz',
          word: 'khubz',
          who: 'Sami',
          context: 'review',
          prompt:
            o.words.khubz.primary === 'read'
              ? 'Which word goes on Fatima’s order?'
              : 'What did Fatima put in this order?',
        },
      ];
    return [line('Sami', 'I found my sandals where you said. I’m keeping them on this time.')];
  }
  return [
    line('Sami', 'I left my sandals by the well. I’ve looked all round it.'),
    {
      kind: 'choice',
      step: {
        activity: 'village.guide',
        en: 'You saw them behind the well. Give Sami the direction.',
        hint: 'khalfa means behind. taḥta means below. fawqa means above.',
        onHelp: () => remember('guideHelp').run(),
        options: ['khalf', 'taht', 'fawq'].map((id) => ({
          key: id,
          ar: WORDS[id].ar,
          tr: WORDS[id].tr,
          voice: id,
          correct: id === 'khalf',
          miss: () => remember('guideRetry').run(),
          gentle:
            id === 'taht'
              ? 'Sami kneels down. “Under the well? Only mud here.”'
              : 'Sami looks up. “On the roof? How would they get there?”',
        })),
      },
    },
    remember('guidedSami'),
    line('Sami', 'There! Behind the well. I can see the straps now.'),
  ];
}
