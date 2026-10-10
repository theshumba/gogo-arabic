import {
  validateSeaOfInk,
  applySeaOfInkEvent,
  seaOfInkAvailable,
  seaOfInkConversation,
  seaOfInkTurn,
  SEA_OF_INK_WORK_MODELS,
} from './seaOfInk.js';
import { seaOfInkTarget, seaOfInkNear } from './seaOfInkPhysical.js';
import { seaOfInkObjectAsset } from './seaOfInkProjection.js';
import {
  seaOfInkWordsTaught,
  seaOfInkCanWrite,
  seaOfInkWrittenReply,
  seaOfInkProfile,
} from './seaOfInkLearning.js';
import { seaOfInkWorkStep } from './seaOfInkWork.js';
export function canonicalSeaOfInkCommand(root, event, { demo = false, physical } = {}) {
  let s;
  try {
    s = validateSeaOfInk(root?.oasisJourney?.seaOfInk, { demo });
  } catch {
    return null;
  }
  if (
    !event ||
    event.revision !== s.revision ||
    !seaOfInkAvailable(root, demo) ||
    (event.type === 'skip' && !demo)
  )
    return null;
  const target = seaOfInkTarget(s, event);
  if (!seaOfInkNear(root, target, physical, { demo })) return null;
  const o = demo ? { ...root.demo.opening, profile: root.demo.profile } : root.opening;
  if (event.type !== 'start' && !seaOfInkWordsTaught(o, undefined, demo)) return null;
  const c = seaOfInkConversation(s),
    t = seaOfInkTurn(s);
  let e = { ...event };
  if (c && ['hear', 'help', 'model', 'replay', 'answer'].includes(e.type)) {
    if (
      (e.type === 'hear' && e.line !== t.prompt) ||
      (e.type === 'model' && !t.choices.includes(e.line)) ||
      (e.type === 'replay' && e.line !== t.repeat)
    )
      return null;
    if (e.type === 'answer') {
      if (e.mode === 'written') {
        if (!seaOfInkCanWrite(o, s, demo)) return null;
        e.selected = seaOfInkWrittenReply(s, e.text);
        if (!e.selected) return null;
      } else {
        e.mode = 'selected';
        if (e.profile && e.profile !== seaOfInkProfile(o)) return null;
      }
    }
    e = { ...e, map: c.map, person: c.person, id: c.id, turn: s.turn };
  }
  if (
    ['witness-model', 'witness'].includes(e.type) &&
    physical?.modelAssets?.['seaOfInk-witness-sign'] !==
      seaOfInkObjectAsset(s, 'seaOfInk-witness-sign')
  )
    return null;
  if (
    ['work-model', seaOfInkWorkStep(s.work)].includes(e.type) &&
    physical?.modelAssets?.[target.object] !== seaOfInkObjectAsset(s, target.object)
  )
    return null;
  const clean = { type: e.type, revision: s.revision };
  for (const key of [
    'variant',
    'line',
    'selected',
    'keepOriginal',
    'id',
    'person',
    'map',
    'turn',
    'mode',
    'at',
    'token',
    'choice',
  ])
    if (Object.hasOwn(e, key)) clean[key] = e[key];
  return clean;
}
export function seaOfInkCommandResult(root, event, options = {}) {
  const e = canonicalSeaOfInkCommand(root, event, options);
  if (!e) return null;
  const s = validateSeaOfInk(root.oasisJourney.seaOfInk, { demo: options.demo === true });
  if (!applySeaOfInkEvent(s, e, { demo: options.demo === true })) return null;
  try {
    return validateSeaOfInk(s, { demo: options.demo === true });
  } catch {
    return null;
  }
}
export function seaOfInkCommandAction(event, physical, { demo = false, replaceLeaf } = {}) {
  return (dispatch, getState) => {
    if (typeof replaceLeaf !== 'function') return false;
    const root = getState(),
      stamp = [
        'answer',
        'supply',
        'copy',
        'lift-wet',
        'seat-wet',
        'dry',
        'lift-dry',
        'bind',
        'shelve',
      ].includes(event.type)
        ? { at: Date.now(), token: event.token || globalThis.crypto.randomUUID() }
        : {};
    const leaf = seaOfInkCommandResult(root, { ...event, ...stamp }, { demo, physical });
    if (!leaf) return false;
    dispatch(replaceLeaf(leaf));
    return true;
  };
}
