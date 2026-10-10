// Explicit mechanics, native-pose, model-end, parent and elapsed-clock fixtures. Never actual played parents.
import assert from 'node:assert/strict';
import { freshOasisJourney } from '../src/data/oasis/journey.js';
import { pathToFileURL } from 'node:url';
import { runPalaceEndingSource } from './palaceEndingSourceExercise.mjs';
import {
  freshSeaOfInk,
  seaOfInkConversation,
  seaOfInkTurn,
  SEA_OF_INK_WORK_MODELS,
  SEA_OF_INK_RETURNS,
  SEA_OF_INK_READINGS,
  validateSeaOfInk,
} from '../src/data/oasis/seaOfInk.js';
import { seaOfInkCommandResult } from '../src/data/oasis/seaOfInkCommands.js';
import { seaOfInkTarget } from '../src/data/oasis/seaOfInkPhysical.js';
import { seaOfInkSpaces, projectSeaOfInkSpace } from '../src/data/oasis/seaOfInkProjection.js';
import { seaOfInkWorkStep, seaOfInkLedger } from '../src/data/oasis/seaOfInkWork.js';
import { SEA_OF_INK_TASK_WORDS } from '../src/data/oasis/seaOfInkCurriculum.js';
import { SEA_OF_INK_LINES, seaOfInkRoute } from '../src/data/oasis/seaOfInkLines.js';
import { nativeSpaceBlocked } from '../src/data/oasis/nativePlaceTools.js';
export function seaOfInkSourceFixture(profile = 'beginner') {
  const root = runPalaceEndingSource(profile).root;
  root.sourceFixtureOnly = true;
  root.oasisJourney = { ...freshOasisJourney(), ...root.oasisJourney };
  root.oasisJourney.seaOfInk = freshSeaOfInk();
  for (const id of SEA_OF_INK_TASK_WORDS)
    if (!root.opening.words[id]?.modalities?.[profile === 'beginner' ? 'listen' : 'read']?.taughtAt)
      root.opening.words[id] = {
        taughtAt: 1000,
        primary: profile === 'beginner' ? 'listen' : 'read',
        modalities: { [profile === 'beginner' ? 'listen' : 'read']: { taughtAt: 1000 } },
      };
  return root;
}
export function seaOfInkSourceApproach(root, e) {
  const target = seaOfInkTarget(root.oasisJourney.seaOfInk, e);
  assert(target, JSON.stringify(e));
  const spaces = seaOfInkSpaces(root.oasisJourney.seaOfInk),
    map =
      target.map ||
      Object.keys(spaces).find((map) => spaces[map].people.some((p) => p.id === target.object)),
    space = spaces[map];
  let actor = [...space.people, ...space.objects].find((a) => a.id === target.object);
  assert(actor, target.object);
  if (actor.on) actor = space.objects.find((a) => a.id === actor.on);
  const position = { x: actor.x - 1, y: actor.y, dir: 'right' };
  assert(!nativeSpaceBlocked(space, position.x, position.y));
  root.opening.map = map;
  root.opening.position = position;
  return seaOfInkSourcePhysical(root);
}
export function seaOfInkSourcePhysical(root) {
  const map = root.opening.map,
    s = root.oasisJourney.seaOfInk,
    space = projectSeaOfInkSpace(map, s);
  return {
    sourcePoseFixture: true,
    player: { map, ...root.opening.position },
    playerTarget: null,
    entityTargets: [],
    people: space.people.map((p) => ({ ...p, map, moving: false })),
    modelAssets: Object.fromEntries(
      space.objects.filter((o) => o.asset).map((o) => [o.id, o.asset])
    ),
    revision: s.revision,
    halted: false,
  };
}
export function runSeaOfInkSource(profile = 'beginner', variant = 'workshop-first') {
  const root = seaOfInkSourceFixture(profile),
    before = structuredClone(root),
    events = [],
    poses = [],
    commands = [];
  let writes = 0;
  const run = (e, { wrong = false } = {}) => {
    const s = root.oasisJourney.seaOfInk,
      physical = seaOfInkSourceApproach(root, e),
      event = {
        ...e,
        revision: s.revision,
        at: 60000 + events.length * 2000,
        token: 'explicit-source-sea-' + events.length,
      },
      leaf = seaOfInkCommandResult(root, event, { physical });
    commands.push({ event: { ...event }, physical: structuredClone(physical) });
    assert(leaf, JSON.stringify({ phase: s.phase, step: seaOfInkWorkStep(s.work), event }));
    root.oasisJourney.seaOfInk = leaf;
    events.push({ type: e.type, wrong, sourceModelEndFixture: true, at: event.at });
    poses.push({
      map: root.opening.map,
      position: { ...root.opening.position },
      leaf: structuredClone(leaf),
    });
  };
  run({ type: 'start', variant });
  while (root.oasisJourney.seaOfInk.phase !== 'complete') {
    const s = root.oasisJourney.seaOfInk,
      c = seaOfInkConversation(s);
    if (c) {
      const t = seaOfInkTurn(s);
      run({ type: 'hear', line: t.prompt });
      for (const line of t.choices) run({ type: 'model', line });
      if (s.turn === 0)
        run({ type: 'answer', selected: t.choices[1], mode: 'selected' }, { wrong: true });
      if (t.repeat) run({ type: 'replay', line: t.repeat });
      if (profile !== 'beginner' && t.familiarWrite) {
        run({ type: 'answer', mode: 'written', text: SEA_OF_INK_LINES[t.answer].ar });
        writes++;
      } else run({ type: 'answer', selected: t.answer, mode: 'selected' });
      continue;
    }
    if (s.phase === 'witness') {
      for (const line of ['siWorkshopFirst', 'siIsletFirst']) run({ type: 'witness-model', line });
      run({ type: 'witness', selected: s.originalDraft }, { wrong: true });
      run({ type: 'witness', selected: seaOfInkRoute(variant) });
      continue;
    }
    if (s.phase === 'proof') {
      for (const line of ['siWorkshopFirst', 'siIsletFirst']) run({ type: 'proof-model', line });
      run({ type: 'proof', selected: s.witness, keepOriginal: true });
      continue;
    }
    const step = seaOfInkWorkStep(s.work);
    run({ type: 'work-model', line: SEA_OF_INK_WORK_MODELS[step] });
    run({ type: step });
  }
  for (const r of SEA_OF_INK_READINGS) {
    for (const line of [r.line, 'siReadingWrong']) run({ type: 'reading-model', id: r.id, line });
    run({ type: 'reading', id: r.id, selected: r.line });
  }
  for (const [person, line] of Object.entries(SEA_OF_INK_RETURNS)) {
    run({ type: 'return-model', person, line });
    run({ type: 'return', person });
  }
  run({ type: 'rest-model', line: 'siRest' });
  run({ type: 'rest' });
  for (const line of ['siDiscovery', 'siDiscoveryWrong']) run({ type: 'discovery-model', line });
  run({ type: 'discover', selected: 'siDiscovery' });
  for (const line of ['siPartner', 'siCompare']) run({ type: 'thread-model', line });
  run({ type: 'thread', choice: 'partner' });
  validateSeaOfInk(root.oasisJourney.seaOfInk);
  assert.deepEqual(seaOfInkLedger(root.oasisJourney.seaOfInk.work), {
    paper: 6,
    ink: 3,
    cord: 3,
    finished: 3,
  });
  for (const [id, v] of Object.entries(before.oasisJourney))
    if (id !== 'seaOfInk') assert.deepEqual(root.oasisJourney[id], v);
  for (const k of ['words', 'letters', 'facts', 'trialHistory', 'attempts'])
    assert.deepEqual(root.opening[k], before.opening[k]);
  return {
    root,
    poses,
    events,
    commands,
    profile,
    variant,
    writes,
    sourceFixtureOnly: true,
    actualModelsEnded: false,
    actualEndingPlayed: false,
    actualJourneys: 0,
  };
}
if (import.meta.url === pathToFileURL(process.argv[1] || '').href)
  for (const profile of ['beginner', 'reader', 'letters'])
    for (const variant of ['workshop-first', 'islet-first']) {
      const r = runSeaOfInkSource(profile, variant);
      console.log(
        JSON.stringify({
          profile,
          variant,
          events: r.events.length,
          writes: r.writes,
          workActions: r.root.oasisJourney.seaOfInk.work.actions.length,
          actualJourneys: 0,
        })
      );
    }
