// One finite edition, no resupply, inventory aliases or material creation.
export const SEA_OF_INK_DRY_MS = 1500;
export const SEA_OF_INK_WORK_STEPS = [
  'supply',
  'copy',
  'lift-wet',
  'seat-wet',
  'dry',
  'lift-dry',
  'bind',
  'shelve',
];
export const freshSeaOfInkWork = () => ({
  paper: 6,
  ink: 3,
  cord: 3,
  held: null,
  copybench: null,
  drying: null,
  edition: [],
  actions: [],
});
export const seaOfInkWorkStep = (w) =>
  w?.actions.length < 24 ? SEA_OF_INK_WORK_STEPS[w.actions.length % 8] : null;
export function seaOfInkWorkApply(w, e) {
  const type = seaOfInkWorkStep(w),
    id = 'copy-' + (w.edition.length + 1);
  if (
    e.type !== type ||
    !Number.isFinite(e.at) ||
    e.at <= 0 ||
    e.at < (w.actions.at(-1)?.at || 0) ||
    typeof e.token !== 'string' ||
    !e.token ||
    e.token.length > 160 ||
    w.actions.some((a) => a.token === e.token)
  )
    return false;
  if (type === 'supply') {
    if (w.paper < 2 || w.held || w.copybench || w.drying) return false;
    w.paper -= 2;
    w.held = { id, kind: 'blank' };
  }
  if (type === 'copy') {
    if (w.held?.id !== id || w.held.kind !== 'blank' || w.ink < 1) return false;
    w.ink--;
    w.held = null;
    w.copybench = { id, kind: 'wet' };
  }
  if (type === 'lift-wet') {
    if (w.copybench?.id !== id || w.held) return false;
    w.held = w.copybench;
    w.copybench = null;
  }
  if (type === 'seat-wet') {
    if (w.held?.id !== id || w.held.kind !== 'wet' || w.drying) return false;
    w.held = null;
    w.drying = { id, kind: 'wet', at: e.at };
  }
  if (type === 'dry') {
    if (w.drying?.id !== id || w.drying.kind !== 'wet' || e.at - w.drying.at < SEA_OF_INK_DRY_MS)
      return false;
    w.drying = { ...w.drying, kind: 'dry' };
  }
  if (type === 'lift-dry') {
    if (w.drying?.id !== id || w.drying.kind !== 'dry' || w.held) return false;
    w.held = { id, kind: 'dry' };
    w.drying = null;
  }
  if (type === 'bind') {
    if (w.held?.id !== id || w.held.kind !== 'dry' || w.cord < 1) return false;
    w.cord--;
    w.held = { id, kind: 'finished' };
  }
  if (type === 'shelve') {
    if (
      w.held?.id !== id ||
      w.held.kind !== 'finished' ||
      w.edition.includes(id) ||
      w.edition.length >= 3
    )
      return false;
    w.held = null;
    w.edition.push(id);
  }
  w.actions.push({ type, id, at: e.at, token: e.token });
  return true;
}
export const seaOfInkLedger = (w) => ({
  paper:
    w.paper +
    2 * (w.edition.length + (w.held ? 1 : 0) + (w.copybench ? 1 : 0) + (w.drying ? 1 : 0)),
  ink: w.ink + w.actions.filter((a) => a.type === 'copy').length,
  cord: w.cord + w.actions.filter((a) => a.type === 'bind').length,
  finished: w.edition.length,
});
export function validateSeaOfInkWork(v) {
  const fail = () => {
      throw Error('The Sea of Ink finite edition must conserve its actual paper, ink and cords.');
    },
    fresh = freshSeaOfInkWork();
  if (
    !v ||
    Object.keys(v).sort().join('|') !== Object.keys(fresh).sort().join('|') ||
    !Array.isArray(v.actions) ||
    v.actions.length > 24
  )
    fail();
  for (const e of v.actions) {
    if (
      !e ||
      Object.keys(e).sort().join('|') !== 'at|id|token|type' ||
      e.id !== 'copy-' + (fresh.edition.length + 1) ||
      !seaOfInkWorkApply(fresh, e)
    )
      fail();
  }
  const stable = (x) =>
    JSON.stringify(x, (k, y) =>
      y && typeof y === 'object' && !Array.isArray(y)
        ? Object.fromEntries(
            Object.keys(y)
              .sort()
              .map((k) => [k, y[k]])
          )
        : y
    );
  if (stable(fresh) !== stable(v)) fail();
  return fresh;
}
