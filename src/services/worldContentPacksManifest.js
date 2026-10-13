// Only trusted same-origin manifests compiled from exact registered source and file bytes.
export const WORLD_CONTENT_PACKS_LIMITS = Object.freeze({
  bytes: 192 * 1024 * 1024,
  entries: 4096,
  packs: 64,
  packBytes: 64 * 1024 * 1024,
  fileBytes: 16 * 1024 * 1024,
  packEntries: 512,
});
// Exact existing openingAudio reuse, no alias row and no duplicate familiar recording.
export const worldContentPacksCanonicalModelID = (id) =>
  id === 'caUnderstood' ? 'mhUnderstood' : id;
const ID = /^[a-zA-Z0-9:_-]{1,160}$/,
  SHA = /^[a-f0-9]{64}$/;
export const worldContentPacksStableJSON = (v) =>
  JSON.stringify(
    v && typeof v === 'object'
      ? Array.isArray(v)
        ? v.map((x) => JSON.parse(worldContentPacksStableJSON(x)))
        : Object.fromEntries(
            Object.keys(v)
              .sort()
              .map((k) => [k, JSON.parse(worldContentPacksStableJSON(v[k]))])
          )
      : v
  );
export async function worldContentPacksSHA(bytes) {
  return [...new Uint8Array(await crypto.subtle.digest('SHA-256', bytes))]
    .map((x) => x.toString(16).padStart(2, '0'))
    .join('');
}
export function worldContentPacksPath(path) {
  if (
    typeof path !== 'string' ||
    !/^assets\/[A-Za-z0-9_./-]+\.(png|webp|jpg|jpeg|wav|ogg|mp3|m4a|woff2?)$/.test(path) ||
    path.includes('..') ||
    path.includes('//') ||
    path.split('/').some((x) => !x)
  )
    throw Error('Untrusted content path');
  return path;
}
export function worldContentPacksURL(path, base) {
  worldContentPacksPath(path);
  const root = new URL(base);
  if (!/^https?:$/.test(root.protocol) || root.search || root.hash || !root.pathname.endsWith('/'))
    throw Error('Invalid application base');
  const url = new URL(path, root);
  if (url.origin !== root.origin || !url.pathname.startsWith(root.pathname))
    throw Error('Content escaped application scope');
  return url.href;
}
export function worldContentPacksValidate(raw) {
  if (
    !raw ||
    raw.schema !== 1 ||
    !ID.test(raw.id) ||
    !ID.test(raw.world) ||
    !ID.test(raw.district) ||
    !SHA.test(raw.version) ||
    !SHA.test(raw.sourceCohort) ||
    !Array.isArray(raw.maps) ||
    !raw.maps.length ||
    new Set(raw.maps).size !== raw.maps.length ||
    raw.maps.some((x) => !ID.test(x))
  )
    throw Error('Invalid content manifest');
  if (
    !Array.isArray(raw.assets) ||
    !raw.assets.length ||
    raw.assets.length > WORLD_CONTENT_PACKS_LIMITS.packEntries ||
    !Array.isArray(raw.models)
  )
    throw Error('Invalid pack entries');
  const paths = new Set(),
    keys = new Set();
  let bytes = 0;
  for (const a of raw.assets) {
    worldContentPacksPath(a.path);
    if (
      paths.has(a.path) ||
      !SHA.test(a.sha256) ||
      !Number.isSafeInteger(a.bytes) ||
      a.bytes <= 0 ||
      a.bytes > WORLD_CONTENT_PACKS_LIMITS.fileBytes ||
      !['image', 'audio', 'font'].includes(a.kind)
    )
      throw Error('Invalid content bytes');
    paths.add(a.path);
    bytes += a.bytes;
    if (a.kind === 'image') {
      if (
        !ID.test(a.key) ||
        keys.has(a.key) ||
        !Number.isSafeInteger(a.width) ||
        !Number.isSafeInteger(a.height) ||
        a.width < 1 ||
        a.height < 1 ||
        a.width > 16384 ||
        a.height > 32768
      )
        throw Error('Invalid native image');
      keys.add(a.key);
      if (
        a.frameWidth !== undefined &&
        (!Number.isSafeInteger(a.frameWidth) ||
          !Number.isSafeInteger(a.frameHeight) ||
          a.frameWidth < 1 ||
          a.frameHeight < 1 ||
          a.width % a.frameWidth ||
          a.height % a.frameHeight)
      )
        throw Error('Invalid native frames');
    }
  }
  if (bytes > WORLD_CONTENT_PACKS_LIMITS.packBytes || bytes !== raw.bytes)
    throw Error('Pack exceeds storage budget');
  const modelIDs = new Set();
  for (const m of raw.models) {
    if (
      !ID.test(m.id) ||
      modelIDs.has(m.id) ||
      typeof m.ar !== 'string' ||
      !m.ar ||
      typeof m.en !== 'string' ||
      !m.en ||
      typeof m.source !== 'string' ||
      !m.source ||
      !raw.assets.some((a) => a.path === m.path && a.kind === 'audio' && a.sha256 === m.sha256)
    )
      throw Error('Teaching model changed or missing');
    modelIDs.add(m.id);
  }
  if (
    !raw.nativePeopleAtlas ||
    raw.nativePeopleAtlas.frameWidth !== 16 ||
    raw.nativePeopleAtlas.frameHeight !== 24 ||
    raw.nativePeopleAtlas.columns !== 16 ||
    !Array.isArray(raw.nativePeopleAtlas.rows) ||
    new Set(raw.nativePeopleAtlas.rows).size !== raw.nativePeopleAtlas.rows.length ||
    !raw.assets.some(
      (a) =>
        a.key === 'opening:people' &&
        a.width === 256 &&
        a.height === raw.nativePeopleAtlas.rows.length * 24 &&
        a.frameWidth === 16 &&
        a.frameHeight === 24
    )
  )
    throw Error('Native cast rows changed');
  return structuredClone(raw);
}
export async function worldContentPacksVerifyManifest(raw, expectedVersion) {
  const m = worldContentPacksValidate(raw);
  const { version, ...body } = m;
  if (
    version !== expectedVersion ||
    (await worldContentPacksSHA(new TextEncoder().encode(worldContentPacksStableJSON(body)))) !==
      version
  )
    throw Error('Content version changed; keep the downloaded edition');
  return m;
}
