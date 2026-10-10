import {
  freshSeaOfInk,
  applySeaOfInkEvent,
  seaOfInkConversation,
  SEA_OF_INK_PHASES,
  SEA_OF_INK_VARIANTS,
  SEA_OF_INK_WORK_MODELS,
  validateSeaOfInk,
} from './seaOfInk.js';
import { seaOfInkRoute } from './seaOfInkLines.js';
import { seaOfInkWorkStep, SEA_OF_INK_DRY_MS } from './seaOfInkWork.js';
import { seaOfInkTarget } from './seaOfInkPhysical.js';
import { projectSeaOfInkSpace } from './seaOfInkProjection.js';
import { SEA_OF_INK_SPACES } from './seaOfInkPlaces.js';
// Every demo step executes one real finite consequence, with explicit source-clock/model bypass.
export function seaOfInkDemoAdvance(s) {
  const start = s.phase,
    run = (e) => applySeaOfInkEvent(s, { ...e, revision: s.revision }, { demo: true }),
    c = seaOfInkConversation(s);
  if (c) {
    while (s.phase === start) {
      const t = seaOfInkConversation(s).turns[s.turn],
        stamp = { id: start, person: c.person, map: c.map, turn: s.turn };
      run({ ...stamp, type: 'hear' });
      for (const line of t.choices) run({ ...stamp, type: 'model', line });
      if (t.repeat) run({ ...stamp, type: 'replay', line: t.repeat });
      run({
        ...stamp,
        type: 'answer',
        selected: t.answer,
        mode: 'selected',
        at: 60000 + s.revision * 2000,
        token: 'explicit-demo-dialogue-' + s.revision,
      });
    }
  } else if (start === 'idle') run({ type: 'start', variant: s.variant || 'workshop-first' });
  else if (start === 'witness') {
    for (const line of ['siWorkshopFirst', 'siIsletFirst']) run({ type: 'witness-model', line });
    run({ type: 'witness', selected: seaOfInkRoute(s.variant) });
  } else if (start === 'proof') {
    for (const line of ['siWorkshopFirst', 'siIsletFirst']) run({ type: 'proof-model', line });
    run({ type: 'proof', selected: s.witness, keepOriginal: true });
  } else if (start === 'work') {
    const step = seaOfInkWorkStep(s.work);
    run({ type: 'work-model', line: SEA_OF_INK_WORK_MODELS[step] });
    run({
      type: step,
      at: Math.max(60000 + s.revision * 2000, (s.work.actions.at(-1)?.at || 0) + SEA_OF_INK_DRY_MS),
      token: 'explicit-demo-work-' + s.revision,
    });
  } else return false;
  if (!s.demoSkips.includes(start)) s.demoSkips.push(start);
  validateSeaOfInk(s, { demo: true });
  return true;
}
export const SEA_OF_INK_DEMO_CHAPTERS = [
  ...SEA_OF_INK_PHASES,
  ...[
    'copy',
    'wet-held',
    'drying',
    'dry-held',
    'binding',
    'one-booklet',
    'two-booklets',
    'edition-ready',
  ],
];
export function seaOfInkDemoPreset(chapter, variant = 'workshop-first') {
  if (!SEA_OF_INK_DEMO_CHAPTERS.includes(chapter) || !SEA_OF_INK_VARIANTS.includes(variant))
    return null;
  const s = freshSeaOfInk();
  const workCount = {
    copy: 1,
    'wet-held': 3,
    drying: 4,
    'dry-held': 6,
    binding: 6,
    'one-booklet': 8,
    'two-booklets': 16,
    'edition-ready': 24,
  }[chapter];
  if (chapter === 'idle') return s;
  applySeaOfInkEvent(s, { type: 'start', variant, revision: 0 }, { demo: true });
  let guard = 0;
  while (
    guard++ < 64 &&
    !(workCount !== undefined ? s.work.actions.length === workCount : s.phase === chapter)
  ) {
    if (!seaOfInkDemoAdvance(s)) return null;
  }
  return validateSeaOfInk(s, { demo: true });
}
export function seaOfInkDemoPose(chapter, variant) {
  const s = seaOfInkDemoPreset(chapter, variant);
  if (!s) return null;
  const e = s.phase === 'idle' ? { type: 'start' } : { type: 'skip' },
    t = seaOfInkTarget(s, e) || { map: 'seaOfInkArrival', object: 'seaOfInkRana' };
  const map =
      t.map ||
      Object.keys(SEA_OF_INK_SPACES).find((m) =>
        SEA_OF_INK_SPACES[m].people.some((p) => p.id === t.object)
      ),
    space = projectSeaOfInkSpace(map, s);
  let o = [...space.people, ...space.objects].find((o) => o.id === t.object);
  if (o.on) o = space.objects.find((p) => p.id === o.on);
  return { map, position: { x: o.x - 1, y: o.y, dir: 'right' } };
}
export const resetSeaOfInkDemo = (journey, demo = false) =>
  demo ? { ...journey, seaOfInk: freshSeaOfInk() } : journey;
