import { nativeSpaceBlocked } from './nativePlaceTools.js';
import { projectSeaOfInkSpace, seaOfInkObjectAsset } from './seaOfInkProjection.js';
import { SEA_OF_INK_WORK_STEPS, seaOfInkWorkStep } from './seaOfInkWork.js';
import { seaOfInkConversation, SEA_OF_INK_READINGS } from './seaOfInk.js';
export const SEA_OF_INK_WORK_TARGETS = {
  supply: { map: 'seaOfInkWorkshop', object: 'seaOfInk-paper-stock' },
  copy: { map: 'seaOfInkWorkshop', object: 'seaOfInk-copy-bench' },
  'lift-wet': { map: 'seaOfInkWorkshop', object: 'seaOfInk-copy-bench' },
  'seat-wet': { map: 'seaOfInkCharts', object: 'seaOfInk-drying-rack' },
  dry: { map: 'seaOfInkCharts', object: 'seaOfInk-drying-rack' },
  'lift-dry': { map: 'seaOfInkCharts', object: 'seaOfInk-drying-rack' },
  bind: { map: 'seaOfInkArrival', object: 'seaOfInk-binding-bench' },
  shelve: { map: 'seaOfInkArrival', object: 'seaOfInk-edition-stand' },
};
export function seaOfInkTarget(s, e) {
  const c = seaOfInkConversation(s);
  if (e.type === 'start') return { map: 'seaOfInkDeparture', object: 'seaOfInkNadia' };
  if (c && ['hear', 'help', 'model', 'replay', 'answer'].includes(e.type))
    return { map: c.map, object: c.person };
  if (['witness', 'witness-model'].includes(e.type))
    return { map: 'seaOfInkIslet', object: 'seaOfInk-witness-sign' };
  if (['proof', 'proof-model'].includes(e.type))
    return { map: 'seaOfInkCharts', object: 'seaOfInk-proof-stand' };
  if (e.type === 'work-model' || SEA_OF_INK_WORK_STEPS.includes(e.type))
    return SEA_OF_INK_WORK_TARGETS[seaOfInkWorkStep(s.work)];
  if (['reading-model', 'reading'].includes(e.type)) {
    const r = SEA_OF_INK_READINGS.find((r) => r.id === e.id);
    return r ? { map: r.map, object: r.object } : null;
  }
  if (['return-model', 'return'].includes(e.type)) return { object: e.person };
  if (['rest-model', 'rest'].includes(e.type))
    return { map: 'seaOfInkArrival', object: 'seaOfInk-rest-target' };
  if (['discovery-model', 'discover', 'thread-model', 'thread'].includes(e.type))
    return { map: 'seaOfInkArrival', object: 'seaOfInk-version-mark' };
  if (e.type === 'skip')
    return c
      ? { map: c.map, object: c.person }
      : s.phase === 'witness'
        ? { map: 'seaOfInkIslet', object: 'seaOfInk-witness-sign' }
        : s.phase === 'proof'
          ? { map: 'seaOfInkCharts', object: 'seaOfInk-proof-stand' }
          : s.phase === 'work'
            ? SEA_OF_INK_WORK_TARGETS[seaOfInkWorkStep(s.work)]
            : null;
  return null;
}
export function seaOfInkPhysicalCurrent(root, physical, { demo = false } = {}) {
  const o = demo ? root.demo?.opening : root.opening,
    p = o?.position,
    s = root.oasisJourney?.seaOfInk;
  if (
    !p ||
    !s ||
    root.time?.isPaused ||
    physical?.halted ||
    !physical?.player ||
    physical.playerTarget !== null ||
    !Array.isArray(physical.entityTargets) ||
    !Array.isArray(physical.people) ||
    physical.revision !== s.revision
  )
    return false;
  const live = physical.player;
  if (
    live.map !== o.map ||
    live.x !== p.x ||
    live.y !== p.y ||
    live.dir !== p.dir ||
    live.moving ||
    physical.entityTargets.some((t) => t.map === o.map && t.x === p.x && t.y === p.y) ||
    physical.people.some((t) => t.map === o.map && t.x === p.x && t.y === p.y)
  )
    return false;
  return true;
}
export function seaOfInkNear(root, target, physical, { demo = false } = {}) {
  if (!target || !seaOfInkPhysicalCurrent(root, physical, { demo })) return false;
  const o = demo ? root.demo.opening : root.opening,
    s = root.oasisJourney.seaOfInk,
    space = projectSeaOfInkSpace(o.map, s),
    p = o.position;
  if (!space || (target.map && target.map !== o.map) || nativeSpaceBlocked(space, p.x, p.y))
    return false;
  let t = [...space.people, ...space.objects].find((t) => t.id === target.object);
  if (!t) return false;
  const person = space.people.some((x) => x.id === t.id);
  if (person) {
    const live = physical.people.find((x) => x.id === t.id && x.map === o.map);
    if (
      !live ||
      live.moving ||
      physical.entityTargets.some((x) => x.map === o.map && x.id === t.id)
    )
      return false;
    t = { ...t, x: live.x, y: live.y };
  } else if (t.on) {
    t = space.objects.find((x) => x.id === t.on);
    if (!t) return false;
  }
  const dx = p.x < t.x ? t.x - p.x : p.x >= t.x + (t.w || 1) ? p.x - t.x - (t.w || 1) + 1 : 0,
    dy = p.y < t.y ? t.y - p.y : p.y >= t.y + (t.h || 1) ? p.y - t.y - (t.h || 1) + 1 : 0;
  if (dx + dy !== 1) return false;
  const dir = dx ? (p.x < t.x ? 'right' : 'left') : p.y < t.y ? 'down' : 'up';
  if (p.dir !== dir) return false;
  return true;
}
export function seaOfInkSceneSnapshot(scene, revision, hidden = false) {
  const map = scene?.map,
    w = scene?.walker;
  if (
    hidden ||
    scene?.loadFailed ||
    !map ||
    !map.id.startsWith('seaOfInk') ||
    !w?.position ||
    !scene.peopleArts
  )
    return null;
  const entityTargets = [];
  for (const [id, walk] of scene.workers?.walkers || [])
    if (walk.motion?.to) entityTargets.push({ id, map: map.id, ...walk.motion.to });
  const people = [];
  for (const p of map.people || []) {
    const walk = scene.workers?.walkers?.get(p.id),
      pose = walk?.position || p,
      display = walk?.display || pose,
      art = scene.peopleArts.get(p.id);
    const frame = walk ?
      Math.floor(p.frame / 16) * 16 +
      ({ down: 0, left: 4, right: 8, up: 12 }[display.dir || pose.dir || p.dir] || 0) +
      (display.frame || 0) : p.frame;
    if (
      !art ||
      art.texture?.key !== 'opening:people' ||
      Number(art.frame?.name) !== frame ||
      art.visible === false ||
      Math.round(display.x * 16) !== art.x ||
      Math.round(display.y * 16) - 8 !== art.y
    )
      return null;
    people.push({
      id: p.id,
      map: map.id,
      x: pose.x,
      y: pose.y,
      moving: Boolean(walk?.motion || walk?.path?.length),
    });
  }
  const modelAssets = {};
  for (const sprite of map.sprites || []) {
    if (!sprite.objectId?.startsWith('seaOfInk-')) continue;
    const art = scene.objectArts?.get(sprite.id);
    if (
      art &&
      art.visible !== false &&
      art.x === sprite.x &&
      art.y === sprite.y &&
      art.texture?.key === 'opening:' + sprite.asset
    )
      modelAssets[sprite.objectId] = sprite.asset;
  }
  return {
    player: { map: map.id, ...w.position, moving: Boolean(w.motion || w.path?.length) },
    playerTarget: w.motion?.to ? { map: map.id, ...w.motion.to } : null,
    entityTargets,
    people,
    modelAssets,
    // Native OpeningScene freezes walking while a moment is open. That is the expected interaction pose, not a paused game.
    momentFrozen: Boolean(scene.frozen),
    halted: Boolean(scene.halted || scene.sys?.isActive?.() === false),
    revision,
  };
}
