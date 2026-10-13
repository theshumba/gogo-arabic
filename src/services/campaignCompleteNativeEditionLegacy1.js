// native-catalog:src/services/worldContentPacksManifest.js
var WORLD_CONTENT_PACKS_LIMITS = Object.freeze({
  bytes: 192 * 1024 * 1024,
  entries: 4096,
  packs: 64,
  packBytes: 64 * 1024 * 1024,
  fileBytes: 16 * 1024 * 1024,
  packEntries: 512
});
var ID = /^[a-zA-Z0-9:_-]{1,160}$/;
var SHA = /^[a-f0-9]{64}$/;
var worldContentPacksStableJSON = (v) => JSON.stringify(
  v && typeof v === "object" ? Array.isArray(v) ? v.map((x) => JSON.parse(worldContentPacksStableJSON(x))) : Object.fromEntries(
    Object.keys(v).sort().map((k) => [k, JSON.parse(worldContentPacksStableJSON(v[k]))])
  ) : v
);
async function worldContentPacksSHA(bytes) {
  return [...new Uint8Array(await crypto.subtle.digest("SHA-256", bytes))].map((x) => x.toString(16).padStart(2, "0")).join("");
}
function worldContentPacksPath(path) {
  if (typeof path !== "string" || !/^assets\/[A-Za-z0-9_./-]+\.(png|webp|jpg|jpeg|wav|ogg|mp3|m4a|woff2?)$/.test(path) || path.includes("..") || path.includes("//") || path.split("/").some((x) => !x))
    throw Error("Untrusted content path");
  return path;
}
function worldContentPacksValidate(raw) {
  if (!raw || raw.schema !== 1 || !ID.test(raw.id) || !ID.test(raw.world) || !ID.test(raw.district) || !SHA.test(raw.version) || !SHA.test(raw.sourceCohort) || !Array.isArray(raw.maps) || !raw.maps.length || new Set(raw.maps).size !== raw.maps.length || raw.maps.some((x) => !ID.test(x)))
    throw Error("Invalid content manifest");
  if (!Array.isArray(raw.assets) || !raw.assets.length || raw.assets.length > WORLD_CONTENT_PACKS_LIMITS.packEntries || !Array.isArray(raw.models))
    throw Error("Invalid pack entries");
  const paths = /* @__PURE__ */ new Set(), keys = /* @__PURE__ */ new Set();
  let bytes = 0;
  for (const a of raw.assets) {
    worldContentPacksPath(a.path);
    if (paths.has(a.path) || !SHA.test(a.sha256) || !Number.isSafeInteger(a.bytes) || a.bytes <= 0 || a.bytes > WORLD_CONTENT_PACKS_LIMITS.fileBytes || !["image", "audio", "font"].includes(a.kind))
      throw Error("Invalid content bytes");
    paths.add(a.path);
    bytes += a.bytes;
    if (a.kind === "image") {
      if (!ID.test(a.key) || keys.has(a.key) || !Number.isSafeInteger(a.width) || !Number.isSafeInteger(a.height) || a.width < 1 || a.height < 1 || a.width > 16384 || a.height > 32768)
        throw Error("Invalid native image");
      keys.add(a.key);
      if (a.frameWidth !== void 0 && (!Number.isSafeInteger(a.frameWidth) || !Number.isSafeInteger(a.frameHeight) || a.frameWidth < 1 || a.frameHeight < 1 || a.width % a.frameWidth || a.height % a.frameHeight))
        throw Error("Invalid native frames");
    }
  }
  if (bytes > WORLD_CONTENT_PACKS_LIMITS.packBytes || bytes !== raw.bytes)
    throw Error("Pack exceeds storage budget");
  const modelIDs = /* @__PURE__ */ new Set();
  for (const m of raw.models) {
    if (!ID.test(m.id) || modelIDs.has(m.id) || typeof m.ar !== "string" || !m.ar || typeof m.en !== "string" || !m.en || typeof m.source !== "string" || !m.source || !raw.assets.some((a) => a.path === m.path && a.kind === "audio" && a.sha256 === m.sha256))
      throw Error("Teaching model changed or missing");
    modelIDs.add(m.id);
  }
  if (!raw.nativePeopleAtlas || raw.nativePeopleAtlas.frameWidth !== 16 || raw.nativePeopleAtlas.frameHeight !== 24 || raw.nativePeopleAtlas.columns !== 16 || !Array.isArray(raw.nativePeopleAtlas.rows) || new Set(raw.nativePeopleAtlas.rows).size !== raw.nativePeopleAtlas.rows.length || !raw.assets.some(
    (a) => a.key === "opening:people" && a.width === 256 && a.height === raw.nativePeopleAtlas.rows.length * 24 && a.frameWidth === 16 && a.frameHeight === 24
  ))
    throw Error("Native cast rows changed");
  return structuredClone(raw);
}
async function worldContentPacksVerifyManifest(raw, expectedVersion) {
  const m = worldContentPacksValidate(raw);
  const { version, ...body } = m;
  if (version !== expectedVersion || await worldContentPacksSHA(new TextEncoder().encode(worldContentPacksStableJSON(body))) !== version)
    throw Error("Content version changed; keep the downloaded edition");
  return m;
}

// native-catalog:src/services/nativeRuntimeEditionIndex.js
var freeze = (value) => {
  if (value && typeof value === "object") {
    Object.values(value).forEach(freeze);
    Object.freeze(value);
  }
  return value;
};
async function nativeRuntimeEditionIndex(raw) {
  const edition = structuredClone(raw);
  if (edition.schema !== 1 || !["current231", "futureBoatyard237"].includes(edition.id) || !/^[a-f0-9]{64}$/.test(edition.sourceCohort || "") || !edition.maps || !edition.packs || !edition.models)
    throw Error("Exact native source edition is required");
  const count = edition.id === "current231" ? [231, 217] : [237, 223];
  if (Object.keys(edition.maps).length !== count[0] || edition.atlas?.rows?.length !== count[1]) throw Error("Native edition counts changed");
  if (await worldContentPacksSHA(new TextEncoder().encode(worldContentPacksStableJSON(edition.sourceHashes))) !== edition.sourceCohort) throw Error("Source cohort does not match its pins");
  for (const [district, manifest] of Object.entries(edition.packs)) {
    worldContentPacksValidate(manifest);
    await worldContentPacksVerifyManifest(manifest, manifest.version);
    if (manifest.sourceCohort !== edition.sourceCohort || manifest.district !== district) throw Error("District source changed");
    if (worldContentPacksStableJSON(manifest.nativePeopleAtlas) !== worldContentPacksStableJSON(edition.atlas)) throw Error("Native frame rows changed");
  }
  for (const [id, map] of Object.entries(edition.maps)) {
    const manifest = edition.packs[map.district];
    if (!Number.isInteger(map.width) || !Number.isInteger(map.height) || map.width < 1 || map.height < 1 || !manifest?.maps.includes(id) || map.portals.some((t) => !edition.maps[t.warp?.to])) throw Error("Map index changed");
    for (const model of map.models) if (!edition.models[model]) throw Error("Canonical model resolver changed");
  }
  for (const [id, row] of Object.entries(edition.models)) {
    if (id === "caUnderstood" || row.id !== id || !row.registeredRow || !row.sha256 || !row.path) throw Error("Canonical resolver contains an alias or incomplete source row");
  }
  return freeze(edition);
}

// native-catalog:src/services/nativeRuntimeEditionAccess.js
function nativeRuntimeEditionPortalAllowed(target, from, state, demo) {
  if (!target?.warp) return false;
  if (demo) return true;
  const opening = state.opening || {}, facts = opening.facts || {};
  const pages = state.oasisJourney?.campaign?.pages || [];
  if (from === "bedroom" && !opening.profile) return false;
  if (target.requiresMasterPages?.some((id) => !pages.includes(id))) return false;
  if (target.requiresMasterPage && !pages.includes(target.requiresMasterPage)) return false;
  if (target.requires?.some((id) => !facts[id])) return false;
  return !target.gate || Boolean(facts[target.gate === "gotErrand" ? "errand" : target.gate]);
}
function nativeRuntimeEditionCanEnter(edition, id, state, demo) {
  if (!edition.maps[id]) return false;
  if (demo) return true;
  if (state.opening?.map === id || id === "bedroom") return true;
  const roots = ["bedroom"];
  if (edition.maps[state.opening?.map] && state.opening.map !== "bedroom") roots.push(state.opening.map);
  const visited = new Set(roots), pending = [...roots];
  while (pending.length) {
    const from = pending.shift();
    for (const target of edition.maps[from]?.portals || []) {
      const to = target.warp.to;
      if (!edition.maps[to] || visited.has(to) || !nativeRuntimeEditionPortalAllowed(target, from, state, false)) continue;
      if (to === id) return true;
      visited.add(to);
      pending.push(to);
    }
  }
  return false;
}
function nativeRuntimeEditionRevision(state, demo) {
  const opening = demo ? state.demo?.opening : state.opening;
  return worldContentPacksStableJSON({
    profile: (demo ? state.demo?.profile : state.opening?.profile) || "unassigned",
    map: opening?.map || "bedroom",
    position: opening?.position || null,
    initialLifeMinute: state.oasisLife?.town ? null : state.time?.totalGameMinutes ?? null,
    facts: opening?.facts || {},
    oasisLife: state.oasisLife || null,
    villageLife: state.villageLife || null,
    oasisJourney: state.oasisJourney || null
    // The gate also guards the actual walker pose. Learned-word counters are not projection changes.
  });
}
export {
  nativeRuntimeEditionCanEnter as canEnter,
  nativeRuntimeEditionRevision as revision,
  nativeRuntimeEditionIndex as validate,
  worldContentPacksVerifyManifest as verifyManifest
};
