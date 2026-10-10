import {
  freshNativeDialogue,
  clearNativeDialogue,
  applyNativeDialogue,
  validateNativeDialogue,
} from './boundedNativeDialogue.js';
import {
  SEA_OF_INK_LINES,
  seaOfInkRoute,
  seaOfInkOriginal,
  seaOfInkObservation,
} from './seaOfInkLines.js';
import {
  freshSeaOfInkWork,
  validateSeaOfInkWork,
  seaOfInkWorkApply,
  seaOfInkWorkStep,
} from './seaOfInkWork.js';
import { PALACE_ENDING_PAGES, palaceEndingContract, validatePalaceEnding } from './palaceEnding.js';
import { palaceEndingPrerequisites } from './palaceEndingCommands.js';
export const SEA_OF_INK_PHASES = [
  'idle',
  'invitation',
  'witness',
  'clarify',
  'proof',
  'acknowledge',
  'work',
  'outcome',
  'complete',
];
export const SEA_OF_INK_VARIANTS = ['workshop-first', 'islet-first'];
export const SEA_OF_INK_TASK =
  'three-booklet-witnessed-order-retained-draft-acknowledged-proof-bounded-copy-dry-bind';
export const SEA_OF_INK_RETURNS = {
  seaOfInkNadia: 'siReturnNadia',
  seaOfInkMazin: 'siReturnMazin',
  seaOfInkLina: 'siReturnLina',
  seaOfInkSalim: 'siReturnSalim',
  seaOfInkHuda: 'siReturnHuda',
  seaOfInkRana: 'siReturnRana',
};
export const SEA_OF_INK_READINGS = [
  {
    id: 'draft',
    object: 'seaOfInk-draft-reading',
    map: 'seaOfInkDeparture',
    line: 'siDraftReading',
  },
  { id: 'proof', object: 'seaOfInk-proof-reading', map: 'seaOfInkCharts', line: 'siProofReading' },
  { id: 'drying', object: 'seaOfInk-dry-reading', map: 'seaOfInkWorkshop', line: 'siDryReading' },
  {
    id: 'edition',
    object: 'seaOfInk-edition-reading',
    map: 'seaOfInkArrival',
    line: 'siEditionReading',
  },
];
const t = (prompt, answer, other, extra = {}) => ({
  prompt,
  answer,
  choices: [answer, other],
  ...extra,
});
export function seaOfInkConversation(s) {
  const talks = {
    invitation: {
      person: 'seaOfInkNadia',
      map: 'seaOfInkDeparture',
      turns: [
        t('siInvitation', 'siThreeBooklets', 'siEndlessCopies'),
        t('siOriginalQuestion', 'siKeepDraft', 'siEraseDraft', { familiarWrite: true }),
      ],
    },
    clarify: {
      person: 'seaOfInkLina',
      map: 'seaOfInkIslet',
      turns: [
        t(
          'siWitnessQuestion',
          seaOfInkObservation(s.variant),
          seaOfInkObservation(s.variant === 'workshop-first' ? 'islet-first' : 'workshop-first'),
          { familiarWrite: true }
        ),
        t('siRepeatQuestion', 'siRepeat', 'siNoRepeat', { repeat: 'siRepeat' }),
        t('siClarifyQuestion', 'siClarifyYes', 'siInventOrder'),
      ],
    },
    acknowledge: {
      person: 'seaOfInkNadia',
      map: 'seaOfInkDeparture',
      turns: [
        t('siProofQuestion', 'siAcknowledge', 'siUnwitnessedProof'),
        t('siDraftProofQuestion', 'siSeparateVersions', 'siMergeVersions', { familiarWrite: true }),
      ],
    },
    outcome: {
      person: 'seaOfInkRana',
      map: 'seaOfInkArrival',
      turns: [
        t('siOutcomeQuestion', 'siOutcome', 'siFalseOutcome', { familiarWrite: true }),
        t('siNextQuestion', 'siNext', 'siCertificate'),
      ],
    },
  };
  return talks[s?.phase] ? { id: s.phase, ...talks[s.phase] } : null;
}
export const seaOfInkTurn = (s) => seaOfInkConversation(s)?.turns[s.turn];
export const SEA_OF_INK_WORK_MODELS = {
  supply: 'siTakeSheets',
  copy: 'siCopyInstruction',
  'lift-wet': 'siLiftWet',
  'seat-wet': 'siDryInstruction',
  dry: 'siDryWait',
  'lift-dry': 'siLiftDry',
  bind: 'siBindInstruction',
  shelve: 'siPlaceCopy',
};
export const freshSeaOfInk = () => ({
  version: 1,
  phase: 'idle',
  variant: null,
  revision: 0,
  ...freshNativeDialogue(),
  originalDraft: null,
  witness: null,
  proof: null,
  acknowledged: false,
  witnessModels: [],
  witnessReplies: [],
  proofModels: [],
  workModels: [],
  work: freshSeaOfInkWork(),
  readingModels: [],
  readings: [],
  returnModels: [],
  returns: [],
  restModels: [],
  rested: false,
  discoveryModels: [],
  discovered: false,
  threadModels: [],
  thread: null,
  demoSkips: [],
});
export function seaOfInkAvailable(root, demo = false) {
  if (demo) return true;
  try {
    const c = root?.oasisJourney?.campaign,
      s = validatePalaceEnding(root?.oasisJourney?.palaceEnding),
      ending = palaceEndingContract(s);
    return Boolean(
      palaceEndingPrerequisites(root) &&
      ending &&
      c?.pages.length === 8 &&
      PALACE_ENDING_PAGES.every((id, i) => c.pages[i] === id) &&
      JSON.stringify(c.ending) === JSON.stringify(ending)
    );
  } catch {
    return false;
  }
}
const advance = (s, phase) => {
  s.phase = phase;
  s.turn = 0;
  clearNativeDialogue(s);
};
export function applySeaOfInkEvent(s, e, { demo = false } = {}) {
  if (!e || e.revision !== s.revision) return false;
  let changed = false;
  if (e.type === 'start' && s.phase === 'idle' && SEA_OF_INK_VARIANTS.includes(e.variant)) {
    s.variant = e.variant;
    s.originalDraft = seaOfInkOriginal(e.variant);
    advance(s, 'invitation');
    changed = true;
  }
  const c = seaOfInkConversation(s);
  if (c) {
    if (e.type === 'answer' && s.attempts.length >= 64)
      s.attempts = s.attempts
        .filter((a) => a.correct)
        .concat(s.attempts.filter((a) => !a.correct).slice(-32))
        .sort((a, b) => a.at - b.at);
    const r = applyNativeDialogue(s, e, c, { demo, task: SEA_OF_INK_TASK });
    if (r.changed) {
      changed = true;
      if (r.finished) {
        if (s.phase === 'invitation') advance(s, 'witness');
        else if (s.phase === 'clarify') advance(s, 'proof');
        else if (s.phase === 'acknowledge') {
          s.acknowledged = true;
          advance(s, 'work');
        } else advance(s, 'complete');
      }
    }
  }
  if (
    e.type === 'witness-model' &&
    s.phase === 'witness' &&
    ['siWorkshopFirst', 'siIsletFirst'].includes(e.line) &&
    !s.witnessModels.includes(e.line)
  ) {
    s.witnessModels.push(e.line);
    changed = true;
  }
  if (
    e.type === 'witness' &&
    s.phase === 'witness' &&
    s.witnessModels.length === 2 &&
    ['siWorkshopFirst', 'siIsletFirst'].includes(e.selected)
  ) {
    const correct = e.selected === seaOfInkRoute(s.variant);
    if (s.witnessReplies.length >= 32) s.witnessReplies = s.witnessReplies.filter((a) => a.correct);
    s.witnessReplies.push({ selected: e.selected, correct });
    if (correct) {
      s.witness = e.selected;
      advance(s, 'clarify');
    }
    changed = true;
  }
  if (
    e.type === 'proof-model' &&
    s.phase === 'proof' &&
    ['siWorkshopFirst', 'siIsletFirst'].includes(e.line) &&
    !s.proofModels.includes(e.line)
  ) {
    s.proofModels.push(e.line);
    changed = true;
  }
  if (
    e.type === 'proof' &&
    s.phase === 'proof' &&
    s.proofModels.length === 2 &&
    e.selected === s.witness &&
    e.keepOriginal === true
  ) {
    s.proof = e.selected;
    advance(s, 'acknowledge');
    changed = true;
  }
  const step = seaOfInkWorkStep(s.work),
    key = s.work.actions.length + ':' + SEA_OF_INK_WORK_MODELS[step];
  if (
    e.type === 'work-model' &&
    s.phase === 'work' &&
    e.line === SEA_OF_INK_WORK_MODELS[step] &&
    !s.workModels.includes(key)
  ) {
    s.workModels.push(key);
    changed = true;
  }
  if (
    s.phase === 'work' &&
    e.type === step &&
    s.acknowledged &&
    s.workModels.includes(key) &&
    seaOfInkWorkApply(s.work, e)
  ) {
    changed = true;
    if (s.work.edition.length === 3) advance(s, 'outcome');
  }
  if (s.phase === 'complete') {
    const r = SEA_OF_INK_READINGS.find((r) => r.id === e.id);
    if (
      e.type === 'reading-model' &&
      r &&
      [r.line, 'siReadingWrong'].includes(e.line) &&
      !s.readingModels.includes(r.id + ':' + e.line)
    ) {
      s.readingModels.push(r.id + ':' + e.line);
      changed = true;
    }
    if (
      e.type === 'reading' &&
      r &&
      [r.line, 'siReadingWrong'].every((id) => s.readingModels.includes(r.id + ':' + id)) &&
      e.selected === r.line &&
      !s.readings.includes(r.id)
    ) {
      s.readings.push(r.id);
      changed = true;
    }
    if (
      e.type === 'return-model' &&
      SEA_OF_INK_RETURNS[e.person] === e.line &&
      !s.returnModels.includes(e.person)
    ) {
      s.returnModels.push(e.person);
      changed = true;
    }
    if (e.type === 'return' && s.returnModels.includes(e.person) && !s.returns.includes(e.person)) {
      s.returns.push(e.person);
      changed = true;
    }
    if (e.type === 'rest-model' && e.line === 'siRest' && !s.restModels.length) {
      s.restModels.push(e.line);
      changed = true;
    }
    if (e.type === 'rest' && s.restModels.length && !s.rested) {
      s.rested = true;
      changed = true;
    }
    if (
      s.readings.length === 4 &&
      s.returns.length === 6 &&
      e.type === 'discovery-model' &&
      ['siDiscovery', 'siDiscoveryWrong'].includes(e.line) &&
      !s.discoveryModels.includes(e.line)
    ) {
      s.discoveryModels.push(e.line);
      changed = true;
    }
    if (
      e.type === 'discover' &&
      s.discoveryModels.length === 2 &&
      e.selected === 'siDiscovery' &&
      !s.discovered
    ) {
      s.discovered = true;
      changed = true;
    }
    if (
      s.discovered &&
      e.type === 'thread-model' &&
      ['siPartner', 'siCompare'].includes(e.line) &&
      !s.threadModels.includes(e.line)
    ) {
      s.threadModels.push(e.line);
      changed = true;
    }
    if (
      s.discovered &&
      s.threadModels.length === 2 &&
      e.type === 'thread' &&
      ['partner', 'compare'].includes(e.choice) &&
      s.thread === null
    ) {
      s.thread = e.choice;
      changed = true;
    }
  }
  if (changed) s.revision++;
  return changed;
}
export function validateSeaOfInk(v, { demo = false } = {}) {
  if (v === undefined) return freshSeaOfInk();
  const fail = () => {
      throw Error('Invalid Sea of Ink witnessed edition. The current game has not changed.');
    },
    f = freshSeaOfInk(),
    rank = SEA_OF_INK_PHASES.indexOf(v?.phase);
  if (
    !v ||
    Array.isArray(v) ||
    Object.keys(v).sort().join('|') !== Object.keys(f).sort().join('|') ||
    v.version !== 1 ||
    rank < 0 ||
    !Number.isSafeInteger(v.revision) ||
    v.revision < 0 ||
    v.revision > 100000 ||
    (v.variant !== null && !SEA_OF_INK_VARIANTS.includes(v.variant))
  )
    fail();
  const s = JSON.parse(JSON.stringify(v));
  const list = (a, ids, max = ids.length) => {
    if (
      !Array.isArray(a) ||
      a.length > max ||
      new Set(a).size !== a.length ||
      a.some((x) => !ids.includes(x))
    )
      fail();
  };
  if (
    (rank === 0 && (s.variant !== null || s.revision)) ||
    (rank > 0 && !s.variant) ||
    s.originalDraft !== (rank > 0 ? seaOfInkOriginal(s.variant) : null) ||
    s.witness !== (rank >= 3 ? seaOfInkRoute(s.variant) : null) ||
    s.proof !== (rank >= 5 ? seaOfInkRoute(s.variant) : null) ||
    s.acknowledged !== rank >= 6
  )
    fail();
  for (const key of ['acknowledged', 'rested', 'discovered'])
    if (typeof s[key] !== 'boolean') fail();
  list(s.witnessModels, ['siWorkshopFirst', 'siIsletFirst']);
  list(s.proofModels, ['siWorkshopFirst', 'siIsletFirst']);
  if (
    (rank < 2 && s.witnessModels.length) ||
    (rank >= 3 && s.witnessModels.length !== 2) ||
    (rank < 4 && s.proofModels.length) ||
    (rank >= 5 && s.proofModels.length !== 2)
  )
    fail();
  if (
    !Array.isArray(s.witnessReplies) ||
    s.witnessReplies.length > 32 ||
    s.witnessReplies.some(
      (a) =>
        Object.keys(a).sort().join('|') !== 'correct|selected' ||
        !s.witnessModels.includes(a.selected) ||
        a.correct !== (a.selected === seaOfInkRoute(s.variant))
    ) ||
    s.witnessReplies.filter((a) => a.correct).length !== (rank >= 3 ? 1 : 0)
  )
    fail();
  s.work = validateSeaOfInkWork(s.work);
  if (
    (rank < 6 && s.work.actions.length) ||
    (rank === 6 && s.work.actions.length >= 24) ||
    (rank >= 7 && s.work.actions.length !== 24)
  )
    fail();
  const allowed = Array.from(
    { length: 24 },
    (_, i) =>
      i +
      ':' +
      SEA_OF_INK_WORK_MODELS[
        ['supply', 'copy', 'lift-wet', 'seat-wet', 'dry', 'lift-dry', 'bind', 'shelve'][i % 8]
      ]
  );
  list(s.workModels, allowed);
  if (
    (rank < 6 && s.workModels.length) ||
    s.workModels.some((k) => Number(k.split(':')[0]) > s.work.actions.length) ||
    s.work.actions.some((a, i) => !s.workModels.includes(i + ':' + SEA_OF_INK_WORK_MODELS[a.type]))
  )
    fail();
  const choices = [
    ...new Set(
      SEA_OF_INK_VARIANTS.flatMap((variant) =>
        ['invitation', 'clarify', 'acknowledge', 'outcome'].flatMap((phase) =>
          seaOfInkConversation({ phase, variant }).turns.flatMap((t) => t.choices)
        )
      )
    ),
  ];
  Object.assign(
    s,
    validateNativeDialogue(s, seaOfInkConversation(s), {
      demo,
      fail,
      allChoices: choices,
      task: SEA_OF_INK_TASK,
      specForAttempt: (a) => seaOfInkConversation({ phase: a.id, variant: a.variant }),
      attemptAllowed: (a) =>
        a.variant === s.variant &&
        a.revision < s.revision &&
        SEA_OF_INK_PHASES.indexOf(a.id) <= rank,
    })
  );
  if (!demo) {
    const required = ['invitation', 'clarify', 'acknowledge', 'outcome'].flatMap((phase) => {
        const i = SEA_OF_INK_PHASES.indexOf(phase),
          c = seaOfInkConversation({ phase, variant: s.variant });
        return c.turns
          .slice(0, rank > i ? c.turns.length : s.phase === phase ? s.turn : 0)
          .map((_, turn) => phase + ':' + turn);
      }),
      correct = s.attempts.filter((a) => a.correct);
    if (
      correct.length !== required.length ||
      new Set(correct.map((a) => a.id + ':' + a.turn)).size !== correct.length ||
      correct.some((a) => !required.includes(a.id + ':' + a.turn))
    )
      fail();
  }
  list(
    s.readingModels,
    SEA_OF_INK_READINGS.flatMap((r) => [r.id + ':' + r.line, r.id + ':siReadingWrong'])
  );
  list(
    s.readings,
    SEA_OF_INK_READINGS.map((r) => r.id)
  );
  list(s.returnModels, Object.keys(SEA_OF_INK_RETURNS));
  list(s.returns, Object.keys(SEA_OF_INK_RETURNS));
  list(s.restModels, ['siRest']);
  list(s.discoveryModels, ['siDiscovery', 'siDiscoveryWrong']);
  list(s.threadModels, ['siPartner', 'siCompare']);
  list(s.demoSkips, SEA_OF_INK_PHASES);
  if (
    (!demo && s.demoSkips.length) ||
    (rank < 8 &&
      [
        s.readingModels,
        s.readings,
        s.returnModels,
        s.returns,
        s.restModels,
        s.discoveryModels,
        s.threadModels,
      ].some((a) => a.length)) ||
    (rank < 8 && (s.rested || s.discovered || s.thread !== null)) ||
    (s.rested && !s.restModels.length) ||
    s.readings.some((id) => {
      const r = SEA_OF_INK_READINGS.find((r) => r.id === id);
      return ![r.line, 'siReadingWrong'].every((line) => s.readingModels.includes(id + ':' + line));
    }) ||
    s.returns.some((id) => !s.returnModels.includes(id)) ||
    (s.discoveryModels.length && (s.readings.length !== 4 || s.returns.length !== 6)) ||
    (s.discovered && s.discoveryModels.length !== 2) ||
    (s.threadModels.length && !s.discovered) ||
    (s.thread !== null && !['partner', 'compare'].includes(s.thread)) ||
    (s.thread !== null && s.threadModels.length !== 2)
  )
    fail();
  return s;
}
export const seaOfInkObjective = (s = freshSeaOfInk()) =>
  s.phase === 'work'
    ? {
        supply: 'Take the next two sheets from the finite workshop stock.',
        copy: 'Copy the acknowledged proof on the supported copying bench.',
        'lift-wet': 'Lift the wet pair with its own native carry pose.',
        'seat-wet': 'Seat the wet pair on Salim’s drying rack.',
        dry: 'Let this supported pair dry before lifting it.',
        'lift-dry': 'Lift the actually dried pair.',
        bind: 'Bind this dry pair with one cord at Huda’s bench.',
        shelve: 'Place this finished booklet on the edition stand.',
      }[seaOfInkWorkStep(s.work)]
    : {
        idle: 'Ask Nadia about one finite edition of route-instruction booklets.',
        invitation: 'Keep the first draft and agree to three copies.',
        witness: 'Observe Lina’s actual supported instruction sign.',
        clarify: 'Report the wording you witnessed and ask for repetition.',
        proof: 'Keep the acknowledged-order proof beside the unchanged draft.',
        acknowledge: 'Let Nadia acknowledge the correction and distinguish the three versions.',
        outcome: 'Tell Rana what you actually made and retained.',
        complete:
          'Return to the four supported readings and six people, or rest and choose another reading approach.',
      }[s.phase];
