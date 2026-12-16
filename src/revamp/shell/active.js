// First-attempt samples only. No timestamps, text, identifiers or recordings leave the device.
export const sampleKey = 'gogo-revamp:active-arabic-v1';
export const targetSeconds = 7920000;

export function samples(storage) {
  try {
    return JSON.parse((storage || globalThis.localStorage).getItem(sampleKey)) || {};
  } catch {
    return {};
  }
}

export function activeSeconds(storage) {
  return Object.values(samples(storage)).reduce(
    (n, r) => n + (r.done && Number.isFinite(r.ms) ? r.ms / 1000 : 0),
    0
  );
}

// An opportunity starts with an explicit preview, never by opening a box.
// Reading and playback can overlap. Settle their union once, prioritising audio.
// A missed answer closes the sample too. Retrying it cannot add more time.
export function firstAttempt(id, storage, now = () => performance.now()) {
  const prior = samples(storage)[id];
  const entry = prior || { read: 0, listen: 0, ms: 0, done: false };
  const seen = new Set();
  let readUntil = 0,
    listening = false,
    last = now(),
    closed = Boolean(prior);
  function write() {
    try {
      (storage || globalThis.localStorage).setItem(
        sampleKey,
        JSON.stringify({ ...samples(storage), [id]: entry })
      );
    } catch {
      /* Private storage may be blocked. Play continues. */
    }
  }
  function settle() {
    const t = now();
    if (!closed) {
      if (listening) entry.listen += Math.max(0, t - last);
      else entry.read += Math.max(0, Math.min(readUntil, t) - last);
      entry.ms = Math.round(entry.listen + entry.read);
    }
    last = t;
  }
  function pause() {
    settle();
    readUntil = 0;
    listening = false;
    if (!closed && seen.size) write();
  }
  return {
    preview(key) {
      pause();
      if (closed || seen.has(key)) return false;
      seen.add(key);
      readUntil = last + 2500;
      write();
      return true;
    },
    sound(on) {
      settle();
      listening = on && !closed;
    },
    release() {
      settle();
      readUntil = 0;
    },
    pause,
    finish() {
      if (closed) return;
      pause();
      entry.done = true;
      write();
      closed = true;
    },
  };
}
