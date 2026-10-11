import { WORLD_STREAMING_LIMITS, worldStreamingCost } from './worldStreamingManifest.js';
// Only this document's verified runtime textures are owned. No save/cache/atlas/file deletion.
export function createWorldStreamingCache({ textures, limits = WORLD_STREAMING_LIMITS }) {
  const entries = new Map(),
    pins = new Map();
  let clock = 0;
  const pinned = (k) => [...pins.values()].some((keys) => keys.has(k));
  const inspect = () => ({
    entries: entries.size,
    decodedBytes: [...entries.values()].reduce((n, a) => n + worldStreamingCost(a), 0),
  });
  const drop = (k) => {
    if (pinned(k)) throw Error('Cannot evict a usable place');
    textures.remove(k);
    entries.delete(k);
  };
  return {
    limits,
    inspect,
    owned: () => new Map(entries),
    assertBinding(a) {
      const old = entries.get(a.key);
      if (old && old.sha256 !== a.sha256)
        throw Error('Changed native key needs a new game document');
      if (!old && textures.exists(a.key))
        throw Error('Foreign texture has no verified binding: ' + a.key);
      return Boolean(old && textures.exists(a.key));
    },
    reserve(assets) {
      const incoming = new Map(assets.map((a) => [a.key, a]));
      for (const a of assets) this.assertBinding(a);
      const want = [...incoming.values()];
      if (
        want.length > limits.residentEntries ||
        want.reduce((n, a) => n + worldStreamingCost(a), 0) > limits.residentBytes
      )
        throw Error('Selected place exceeds the resident media bound');
      const locked = new Map([...entries].filter(([k]) => pinned(k)));
      for (const a of want) locked.set(a.key, a);
      if (
        locked.size > limits.transactionEntries ||
        [...locked.values()].reduce((n, a) => n + worldStreamingCost(a), 0) >
          limits.transactionBytes
      )
        throw Error('Handover exceeds the media bound; current place retained');
      // Evict only old, unpinned, unused managed pictures before staging. Foreign game textures stay untouched.
      for (const [k] of [...entries].sort((a, b) => a[1].used - b[1].used))
        if (!pinned(k) && !incoming.has(k)) drop(k);
    },
    remember(a) {
      entries.set(a.key, { ...a, used: ++clock });
    },
    touch(keys) {
      for (const k of keys) if (entries.has(k)) entries.get(k).used = ++clock;
    },
    pin(token, keys) {
      if (pins.has(token)) throw Error('Duplicate media pin');
      pins.set(token, new Set(keys));
    },
    unpin(token) {
      pins.delete(token);
    },
    rollback(keys) {
      for (const k of keys) if (entries.has(k) && !pinned(k)) drop(k);
    },
    trim(keep) {
      const selected = new Set(keep);
      for (const [k] of entries) if (!pinned(k) && !selected.has(k)) drop(k);
      this.touch(keep);
    },
    clear() {
      if (pins.size) throw Error('Usable media is still pinned');
      for (const k of entries.keys()) drop(k);
    },
  };
}
