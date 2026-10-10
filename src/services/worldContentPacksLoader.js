import {
  worldContentPacksVerifyManifest,
  worldContentPacksSHA,
  worldContentPacksCanonicalModelID,
} from './worldContentPacksManifest.js';
// Preserve root nativePeopleAtlas filename/row order; never crop, renumber or repaint a cast.
export function worldContentPacksRequired(manifest, { mapId, models = [], pictures = [] } = {}) {
  models = models.map(worldContentPacksCanonicalModelID);
  if (!manifest.maps.includes(mapId)) throw Error('Place is outside downloaded district');
  if (pictures.some((key) => !manifest.assets.some((a) => a.kind === 'image' && a.key === key)))
    throw Error('Download the supported work picture before changing this place');
  const wanted = new Set(models);
  if (models.some((id) => !manifest.models.some((m) => m.id === id)))
    throw Error('Teaching voice is not in this selection');
  const needed = manifest.assets.filter(
    (a) =>
      (a.kind === 'image' &&
        (a.maps?.includes(mapId) || a.maps?.includes('*') || pictures.includes(a.key))) ||
      (a.kind === 'audio' && manifest.models.some((m) => wanted.has(m.id) && m.path === a.path))
  );
  return needed;
}
export function createWorldContentPacksLoader({ textures, storage, decodeImage, sourceCohort }) {
  const installed = new Map(),
    pins = new Set();
  let generation = 0;
  return {
    async prepare(manifest, selection, { signal } = {}) {
      const m = await worldContentPacksVerifyManifest(manifest, manifest.version);
      if (m.sourceCohort !== sourceCohort)
        throw Error('Keep using the downloaded game edition until its update is ready');
      const pack = (await storage.read()).packs[m.id];
      if (![pack?.active, pack?.previous].some((edition) => edition?.version === m.version))
        throw Error('Download this place before entering it');
      const assets = worldContentPacksRequired(m, selection).filter((a) => a.kind === 'image'),
        epoch = ++generation,
        decoded = [];
      for (const a of assets) {
        if (signal?.aborted || epoch !== generation)
          throw new DOMException('Scene loading cancelled', 'AbortError');
        if (installed.has(a.key)) {
          if (installed.get(a.key) !== a.sha256)
            throw Error('A changed picture needs a fresh game document');
          continue;
        }
        if (textures.exists(a.key)) throw Error('Existing texture has no verified source binding');
        const bytes = await storage.bytes(a.sha256);
        if (
          !bytes ||
          bytes.byteLength !== a.bytes ||
          (await worldContentPacksSHA(bytes)) !== a.sha256
        )
          throw Error('Picture is unavailable offline');
        const image = await decodeImage(bytes, a, signal);
        if (image.width !== a.width || image.height !== a.height)
          throw Error('Native picture dimensions changed');
        decoded.push({ a, image });
      }
      if (signal?.aborted || epoch !== generation)
        throw new DOMException('Scene loading cancelled', 'AbortError');
      // Add all decoded images before the caller destroys its previous place or commits the new save pose.
      const added = [];
      try {
        for (const { a, image } of decoded) {
          const result = a.frameWidth
            ? textures.addSpriteSheet(a.key, image, {
                frameWidth: a.frameWidth,
                frameHeight: a.frameHeight,
              })
            : textures.addImage(a.key, image);
          if (!result) throw Error('Native texture registration failed');
          installed.set(a.key, a.sha256);
          added.push(a.key);
        }
      } catch (error) {
        for (const key of added) {
          textures.remove(key);
          installed.delete(key);
        }
        throw error;
      }
      return {
        version: m.version,
        map: selection.mapId,
        keys: assets.map((a) => a.key),
        actualNativeRows: m.nativePeopleAtlas.rows,
      };
    },
    cancel() {
      generation++;
    },
    pin(keys) {
      for (const k of keys) pins.add(k);
    },
    unpin(keys) {
      for (const k of keys) pins.delete(k);
    },
    releaseExcept(keys) {
      const keep = new Set([...keys, ...pins]);
      for (const k of installed.keys())
        if (!keep.has(k)) {
          textures.remove(k);
          installed.delete(k);
        }
    },
    verifiedTextures: () => new Map(installed),
  };
}
export function worldContentPacksDecodeImage(bytes, asset, signal) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(new Blob([bytes], { type: 'image/png' })),
      image = new Image();
    const done = (error) => {
        image.onload = null;
        image.onerror = null;
        signal?.removeEventListener('abort', abort);
        URL.revokeObjectURL(url);
        error ? reject(error) : resolve(image);
      },
      abort = () => done(new DOMException('Scene cancelled', 'AbortError'));
    image.onload = () => done();
    image.onerror = () => done(Error('Downloaded picture could not decode'));
    signal?.addEventListener('abort', abort, { once: true });
    if (signal?.aborted) abort();
    else image.src = url;
  });
}
// Small exact model URLs, retained until real onended/error/cancel. No successful synthetic callbacks.
export function createWorldContentPacksAudio({
  storage,
  createAudio = (url) => new Audio(url),
  sourceCohort,
}) {
  let current = null,
    generation = 0;
  const stop = () => {
    generation++;
    current?.cancel();
  };
  return {
    stop,
    async play(manifest, id) {
      id = worldContentPacksCanonicalModelID(id);
      stop();
      const epoch = generation;
      const m = await worldContentPacksVerifyManifest(manifest, manifest.version),
        row = m.models.find((x) => x.id === id);
      if (
        m.sourceCohort !== sourceCohort ||
        !row ||
        ![...Object.values((await storage.read()).packs[m.id] || {})].some(
          (edition) => edition?.version === m.version
        )
      )
        throw Error('Download this teaching voice for the current edition');
      const a = m.assets.find((a) => a.path === row.path),
        bytes = await storage.bytes(a.sha256);
      if (!bytes || (await worldContentPacksSHA(bytes)) !== a.sha256)
        throw Error('Teaching voice is damaged');
      if (epoch !== generation) throw Error('Playback stopped');
      const url = URL.createObjectURL(
        new Blob([bytes], { type: 'audio/' + (row.path.endsWith('.wav') ? 'wav' : 'mpeg') })
      );
      return new Promise((resolve, reject) => {
        const audio = createAudio(url),
          finish = (error) => {
            audio.onended = null;
            audio.onerror = null;
            URL.revokeObjectURL(url);
            if (current?.audio === audio) current = null;
            error ? reject(error) : resolve();
          };
        current = {
          audio,
          cancel: () => {
            audio.pause();
            finish(Error('Playback stopped'));
          },
        };
        audio.onended = () => finish();
        audio.onerror = () => finish(Error('Teaching voice could not play'));
        Promise.resolve(audio.play()).catch(() => finish(Error('Try Hear again')));
      });
    },
  };
}
