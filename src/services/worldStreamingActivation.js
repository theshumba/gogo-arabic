import { worldContentPacksVerifyManifest } from './worldContentPacksManifest.js';
import { worldStreamingLegacySelection } from './worldStreamingLegacy.js';
import { worldStreamingAbortable } from './worldStreamingAbort.js';
import { WORLD_STREAMING_LIMITS } from './worldStreamingManifest.js';
const freeze = (value) => {
  if (value && typeof value === 'object') {
    for (const child of Object.values(value)) freeze(child);
    Object.freeze(value);
  }
  return value;
};
// A small exact source index, not the whole picture/audio catalogue or an alternative save/cache store.
export function worldStreamingIndex(graph, { legacy = false } = {}) {
  const rows = legacy
    ? Object.entries(graph.zones).map(([map, pack]) => [map, pack])
    : Object.entries(graph.places).map(([map, place]) => [map, graph.packs[place.district]]);
  return freeze(
    Object.fromEntries(
      rows.map(([map, pack]) => [
        map,
        { map, pack: pack.id, version: pack.version, sourceCohort: pack.sourceCohort, legacy },
      ])
    )
  );
}
// Gate checks precede manifest selection. Two immutable metadata closures at most, owned only by this document.
export function createWorldStreamingActivation({
  index,
  sourceCohort,
  canEnter,
  context,
  manifestFor,
  timeoutMs = WORLD_STREAMING_LIMITS.timeoutMs,
}) {
  if (
    !index ||
    !/^[a-f0-9]{64}$/.test(sourceCohort) ||
    [canEnter, context, manifestFor].some((fn) => typeof fn !== 'function')
  )
    throw Error('Actual finite activation bindings are required');
  const entries = freeze(structuredClone(index)),
    manifests = new Map();
  let generation = 0,
    controller = null,
    disposed = false;
  if (
    Object.keys(entries).length > 512 ||
    Object.entries(entries).some(
      ([id, r]) =>
        r.map !== id || r.sourceCohort !== sourceCohort || !/^[a-f0-9]{64}$/.test(r.version)
    )
  )
    throw Error('Finite source index changed');
  const cancel = () => {
    generation++;
    controller?.abort();
  };
  return {
    cancel,
    dispose() {
      disposed = true;
      cancel();
      manifests.clear();
    },
    inspect: () => ({ manifestClosures: manifests.size, metadataOnly: true }),
    async selectManifest(id) {
      const row = entries[id];
      if (disposed || !row || !canEnter(id, context())) throw Error('Current world is not ready');
      cancel();
      const epoch = generation,
        stamp = context(),
        own = new AbortController();
      controller = own;
      const timer = setTimeout(() => own.abort(), timeoutMs);
      try {
        const key = row.pack + ':' + row.version;
        let manifest = manifests.get(key);
        if (!manifest) {
          const raw = await worldStreamingAbortable(manifestFor(row), own.signal);
          manifest = structuredClone(raw);
          if (
            manifest.id !== row.pack ||
            manifest.version !== row.version ||
            manifest.sourceCohort !== sourceCohort
          )
            throw Error('Selected source edition drifted');
          if (row.legacy)
            await worldStreamingAbortable(
              worldStreamingLegacySelection(manifest, { mapId: id }, sourceCohort),
              own.signal
            );
          else
            await worldStreamingAbortable(
              worldContentPacksVerifyManifest(manifest, row.version),
              own.signal
            );
          freeze(manifest);
        }
        if (
          disposed ||
          own.signal.aborted ||
          epoch !== generation ||
          stamp !== context() ||
          !canEnter(id, context()) ||
          (!row.legacy && !manifest.maps.includes(id))
        )
          throw Error('World changed before activation');
        manifests.delete(key);
        manifests.set(key, manifest);
        while (manifests.size > 2) manifests.delete(manifests.keys().next().value);
        return manifest;
      } finally {
        clearTimeout(timer);
        if (controller === own) controller = null;
      }
    },
  };
}
