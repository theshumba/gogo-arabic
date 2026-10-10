import {
  projectSeaOfInkSpace,
  projectSeaOfInkMap,
  seaOfInkMomentCard,
} from './seaOfInkProjection.js';
import { SEA_OF_INK_IDS } from './seaOfInkPlaces.js';
import { seaOfInkAvailable, freshSeaOfInk } from './seaOfInk.js';
import { SEA_OF_INK_PRELOAD, seaOfInkDrawCarry } from './seaOfInkScene.js';
import { seaOfInkSceneSnapshot } from './seaOfInkPhysical.js';
import { SEA_OF_INK_DEMO_CHAPTERS, seaOfInkDemoPreset, seaOfInkDemoPose } from './seaOfInkDemo.js';
import { seaOfInkReduce, seaOfInkResetDemoChecks } from './seaOfInkStore.js';
export const SEA_OF_INK_DEMO_ACTION = 'seaOfInk/demo-chapter',
  SEA_OF_INK_RESET_ACTION = 'seaOfInk/demo-reset';
export function seaOfInkPlayerReduce(root, action, { demo = false } = {}) {
  if ([SEA_OF_INK_DEMO_ACTION, SEA_OF_INK_RESET_ACTION].includes(action.type)) {
    if (!demo || action.payload?.demo !== true) return root;
    const chapter = action.type === SEA_OF_INK_RESET_ACTION ? 'idle' : action.payload.chapter,
      variant = action.payload.variant || 'workshop-first';
    if (!SEA_OF_INK_DEMO_CHAPTERS.includes(chapter)) return root;
    const leaf = seaOfInkDemoPreset(chapter, variant),
      pose = seaOfInkDemoPose(chapter, variant);
    if (!leaf || !pose) return root;
    const d =
      action.type === SEA_OF_INK_RESET_ACTION
        ? seaOfInkResetDemoChecks(root.demo, true)
        : root.demo;
    return {
      ...root,
      oasisJourney: { ...root.oasisJourney, seaOfInk: leaf },
      demo: { ...d, opening: { ...d.opening, map: pose.map, position: pose.position } },
    };
  }
  return seaOfInkReduce(root, action, { demo });
}
export function seaOfInkPlayerMoment(root, moment, { demo = false } = {}) {
  const o = demo ? root.demo?.opening : root.opening,
    s = root.oasisJourney?.seaOfInk || freshSeaOfInk(),
    space = projectSeaOfInkSpace(o?.map, s);
  if (!space || !seaOfInkAvailable(root, demo) || moment?.map !== o.map) return null;
  const target = seaOfInkMomentCard(moment, space);
  return [...space.objects, ...space.people].some(
    (x) => x.id === target.id && x.activity?.startsWith('seaOfInk-')
  ) && target.activity?.startsWith('seaOfInk-')
    ? { ...target, connectedScreen: 'SeaOfInkConnectedMoment' }
    : null;
}
export function seaOfInkPlayerMap(base, root, { demo = false } = {}) {
  if (!SEA_OF_INK_IDS[base?.id]) return base;
  if (!seaOfInkAvailable(root, demo)) return null;
  return projectSeaOfInkMap(base, root.oasisJourney?.seaOfInk || freshSeaOfInk());
}
export const seaOfInkPlayerWarpAllowed = (root, target, demo = false) =>
  demo ||
  !(target?.requiresPlayedEnding || SEA_OF_INK_IDS[target?.warp?.to]) ||
  seaOfInkAvailable(root, false);
export function seaOfInkPlayerPreload(scene) {
  for (const key of SEA_OF_INK_PRELOAD)
    scene.load.image('opening:' + key, 'assets/opening/' + key + '.png');
}
export const seaOfInkPlayerPhysical = (scene, root, hidden = false) =>
  seaOfInkSceneSnapshot(scene, root.oasisJourney?.seaOfInk?.revision || 0, hidden);
export const seaOfInkPlayerCarry = (scene, sprite, root) =>
  seaOfInkDrawCarry(scene, sprite, root.oasisJourney?.seaOfInk?.work);
