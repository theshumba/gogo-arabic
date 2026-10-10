import {
  worldContentPacksValidate,
  WORLD_CONTENT_PACKS_LIMITS as LIMITS,
} from './worldContentPacksManifest.js';
export const worldContentPacksFresh = () => ({ schema: 1, revision: 0, assets: {}, packs: {} });
export function worldContentPacksReferences(state) {
  return new Set(
    Object.values(state.packs)
      .flatMap((p) => [
        ...(p.active?.assets || []),
        ...(p.previous?.assets || []),
        ...(p.pending?.received || []).map((path) =>
          p.pending.manifest.assets.find((a) => a.path === path)
        ),
      ])
      .map((a) => a.sha256)
  );
}
export function worldContentPacksTotals(state) {
  return {
    bytes: Object.values(state.assets).reduce((n, a) => n + a.bytes, 0),
    entries: Object.keys(state.assets).length,
  };
}
export function worldContentPacksValidateState(s) {
  if (
    !s ||
    s.schema !== 1 ||
    !Number.isSafeInteger(s.revision) ||
    s.revision < 0 ||
    !s.assets ||
    !s.packs ||
    Object.keys(s.packs).length > LIMITS.packs
  )
    throw Error('Invalid download storage');
  for (const [hash, a] of Object.entries(s.assets))
    if (
      !/^[a-f0-9]{64}$/.test(hash) ||
      !Number.isSafeInteger(a.bytes) ||
      a.bytes < 1 ||
      a.bytes > LIMITS.fileBytes
    )
      throw Error('Invalid cached bytes');
  for (const [id, p] of Object.entries(s.packs)) {
    for (const edition of [p.active, p.previous].filter(Boolean)) {
      worldContentPacksValidate(edition);
      if (edition.id !== id || edition.assets.some((a) => s.assets[a.sha256]?.bytes !== a.bytes))
        throw Error('Incomplete active or retained previous pack');
    }
    if (p.pending) {
      worldContentPacksValidate(p.pending.manifest);
      if (
        p.pending.manifest.id !== id ||
        !['paused', 'downloading', 'failed', 'cancelled'].includes(p.pending.phase) ||
        !Array.isArray(p.pending.received) ||
        new Set(p.pending.received).size !== p.pending.received.length ||
        p.pending.received.some(
          (path) =>
            !p.pending.manifest.assets.some(
              (a) => a.path === path && s.assets[a.sha256]?.bytes === a.bytes
            )
        )
      )
        throw Error('Invalid resumable pack');
    }
  }
  const totals = worldContentPacksTotals(s);
  if (totals.bytes > LIMITS.bytes || totals.entries > LIMITS.entries)
    throw Error('Offline storage limit reached');
  return s;
}
const changed = (s) => {
  s.revision++;
  worldContentPacksValidateState(s);
  return s;
};
export function worldContentPacksBegin(state, manifest) {
  const m = worldContentPacksValidate(manifest),
    s = structuredClone(state),
    p = s.packs[m.id];
  if (p?.pending && p.pending.manifest.version !== m.version)
    throw Error(
      'An unfinished edition is retained. Cancel it explicitly before starting a different edition.'
    );
  if ([p?.active, p?.previous].some((edition) => edition?.version === m.version)) return s;
  if (!p && Object.keys(s.packs).length >= LIMITS.packs)
    throw Error('Downloaded-place limit reached');
  const incoming = m.assets.filter((a) => !s.assets[a.sha256]);
  const totals = worldContentPacksTotals(s);
  if (
    totals.bytes + incoming.reduce((n, a) => n + a.bytes, 0) > LIMITS.bytes ||
    totals.entries + incoming.length > LIMITS.entries
  )
    throw Error('Make room for this update while keeping your current download');
  s.packs[m.id] = {
    active: p?.active || null,
    previous: p?.previous || null,
    pending: {
      manifest: m,
      phase: 'paused',
      received:
        p?.pending?.received ||
        m.assets.filter((a) => s.assets[a.sha256]?.bytes === a.bytes).map((a) => a.path),
      error: null,
    },
  };
  return changed(s);
}
export function worldContentPacksProgress(state, id, version, path) {
  const s = structuredClone(state),
    p = s.packs[id]?.pending;
  if (!p || p.manifest.version !== version) throw Error('Stale download operation');
  const a = p.manifest.assets.find((a) => a.path === path);
  if (!a) throw Error('File outside selected pack');
  const old = s.assets[a.sha256];
  if (old && old.bytes !== a.bytes) throw Error('Conflicting cached bytes');
  s.assets[a.sha256] = { bytes: a.bytes };
  if (!p.received.includes(path)) p.received.push(path);
  p.phase = 'downloading';
  p.error = null;
  return changed(s);
}
export function worldContentPacksPhase(state, id, version, phase, error = null) {
  const s = structuredClone(state),
    p = s.packs[id]?.pending;
  if (!p || p.manifest.version !== version) return s;
  if (!['paused', 'failed', 'cancelled'].includes(phase)) throw Error('Invalid download phase');
  p.phase = phase;
  p.error = error ? String(error).slice(0, 240) : null;
  return changed(s);
}
export function worldContentPacksCommit(state, id, version) {
  const s = structuredClone(state),
    p = s.packs[id]?.pending;
  if (
    !p ||
    p.manifest.version !== version ||
    p.received.length !== p.manifest.assets.length ||
    p.manifest.assets.some(
      (a) => !p.received.includes(a.path) || s.assets[a.sha256]?.bytes !== a.bytes
    )
  )
    throw Error('Incomplete pack cannot replace last usable download');
  s.packs[id] = {
    active: p.manifest,
    previous: s.packs[id].active || s.packs[id].previous || null,
    pending: null,
  };
  return changed(s);
}
// Explicit managed-cache cleanup only, never saves or other databases/caches.
export function worldContentPacksDiscardPending(state, id) {
  const s = structuredClone(state);
  if (s.packs[id]) {
    s.packs[id].pending = null;
    if (!s.packs[id].active) delete s.packs[id];
  }
  return changed(s);
}
export function worldContentPacksPrune(state) {
  const s = structuredClone(state),
    used = worldContentPacksReferences(s),
    remove = Object.keys(s.assets).filter((h) => !used.has(h));
  for (const h of remove) delete s.assets[h];
  return { state: changed(s), remove };
}

export function worldContentPacksRemove(state, id) {
  const s = structuredClone(state);
  delete s.packs[id];
  return worldContentPacksPrune(changed(s));
}
