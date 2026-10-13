import { worldContentPacksStableJSON as stable, worldContentPacksSHA } from './worldContentPacksManifest.js';

const SHA = /^[a-f0-9]{64}$/;
const registeredIndexes = new WeakSet();
const digest = value => worldContentPacksSHA(new TextEncoder().encode(stable(value)));
const freeze = value => {
  if (value && typeof value === 'object') {
    Object.values(value).forEach(freeze);
    Object.freeze(value);
  }
  return value;
};

// Bind exact supplied indexes to their own validator and entrance rules. An ID is not a cohort.
export async function createNativeRuntimeEditionCatalogLifecycle(rows) {
  if (!Array.isArray(rows) || !rows.length || rows.length > 16) throw Error('Supply exact native edition rows');
  const sources = new Map();
  for (const row of rows) {
    if (!SHA.test(row?.sourceCohort) || !SHA.test(row.indexSHA256)
      || typeof row.canEnter !== 'function' || typeof row.revision !== 'function' || typeof row.verifyManifest !== 'function'
      || Boolean(row.index) === Boolean(row.edition)) throw Error('Pinned native index and explicit access rules are required');
    if (sources.has(row.sourceCohort)) throw Error('Conflicting native source cohort');
    const raw = row.index || row.edition;
    if (await digest(raw) !== row.indexSHA256 || raw.sourceCohort !== row.sourceCohort) throw Error('Native index differs from its supplied pin');
    let edition;
    if (row.index) {
      if (!Object.isFrozen(row.index)) throw Error('Supply the registered immutable native index instance');
      if (!registeredIndexes.has(row.index)) {
        if (typeof row.validate !== 'function') throw Error('The exact supplied native index validator is required');
        const validated = await row.validate(structuredClone(row.index));
        if (await digest(validated) !== row.indexSHA256) throw Error('Registered native index differs from its validator');
      }
      edition = row.index;
    } else {
      if (typeof row.validate !== 'function') throw Error('The exact supplied native index validator is required');
      edition = await row.validate(structuredClone(raw));
    }
    if (await digest(edition) !== row.indexSHA256 || edition.sourceCohort !== row.sourceCohort
      || edition.schema !== 1 || !edition.maps || !edition.packs || !edition.models
      || await digest(edition.sourceHashes) !== edition.sourceCohort) throw Error('Validated native index differs from its supplied pins');
    sources.set(edition.sourceCohort, { edition: freeze(edition), canEnter: row.canEnter, revision: row.revision, verifyManifest: row.verifyManifest, project: row.project });
    registeredIndexes.add(edition);
  }
  const resolve = source => {
    const row = sources.get(source);
    if (!SHA.test(source) || !row) throw Error('This offline update has no pinned native source');
    return row.edition;
  };
  const member = edition => {
    const row = sources.get(edition?.sourceCohort);
    if (!row || row.edition !== edition) throw Error('Use the exact registered native index');
    return row;
  };
  const canEnter = (edition, map, state, demo) => {
    if (typeof demo !== 'boolean') throw Error('The actual normal or demo mode is required');
    return Boolean(edition?.maps[map]) && member(edition).canEnter(edition, map, state, demo) === true;
  };
  const revision = (edition, state, demo) => {
    if (typeof demo !== 'boolean') throw Error('The actual normal or demo mode is required');
    const value = member(edition).revision(state, demo);
    if (typeof value !== 'string') throw Error('The native saved-place revision is invalid');
    return value;
  };
  const verifyManifest = async (edition, raw, expectedVersion) => {
    const row = member(edition);
    if (raw?.sourceCohort !== edition.sourceCohort) throw Error('The manifest source cohort differs from its native index');
    return row.verifyManifest(raw, expectedVersion);
  };
  async function updateManifest(edition, state, demo, map, ids = []) {
    const owner = member(edition);
    if (!canEnter(edition, map, state, demo)) throw Error('The actual saved place is not available in this edition');
    if (!Array.isArray(ids)) throw Error('Choose current-place teaching models only');
    ids = [...new Set(ids)].sort();
    if (ids.length > 64 || ids.some(id => !edition.maps[map].models.includes(id))) throw Error('Choose current-place teaching models only');
    const { version: ignored, ...body } = edition.packs[edition.maps[map].district];
    const assets = body.assets.map(asset => structuredClone(asset)), models = ids.map(id => edition.models[id]);
    for (const asset of owner.project?.(edition,map,state,demo)||[]) {
      if(stable(edition.projectionPictures?.[asset.path])!==stable(asset))throw Error('Current projection picture differs from its actual indexed source');
      if(!assets.some(row=>row.path===asset.path))assets.push(structuredClone(asset));
    }
    for (const row of models) {
      if (row.wordPicture && !assets.some(asset => asset.path === row.wordPicture.path)) assets.push(structuredClone(row.wordPicture));
      if (!assets.some(asset => asset.path === row.path)) assets.push({ path: row.path, bytes: row.bytes, sha256: row.sha256, kind: 'audio' });
    }
    const next = { ...body, assets, models, bytes: assets.reduce((sum, asset) => sum + asset.bytes, 0) };
    const version = await digest(next);
    return verifyManifest(edition, { ...next, version }, version);
  }
  async function completedPlace({ edition, storage, state, demo, map }) {
    member(edition);
    if (!canEnter(edition, map, state, demo)) return false;
    const required=member(edition).project?.(edition,map,state,demo)||[];
    const base = edition.packs[edition.maps[map]?.district];
    if (!base) return false;
    const pack = (await storage.read()).packs[base.id];
    for (const candidate of [pack?.active, pack?.previous]) {
      if (candidate?.sourceCohort !== edition.sourceCohort) continue;
      let manifest;
      try { manifest = await verifyManifest(edition, candidate, candidate.version); } catch { continue; }
      if (manifest.id !== base.id || manifest.world !== base.world || manifest.district !== base.district
        || stable(manifest.maps) !== stable(base.maps) || stable(manifest.nativePeopleAtlas) !== stable(base.nativePeopleAtlas)
        || !required.every(asset=>manifest.assets.some(value=>value.path===asset.path&&value.sha256===asset.sha256&&value.bytes===asset.bytes))
        || !base.assets.every(asset => manifest.assets.some(value => stable(asset) === stable(value)))
        || !manifest.models.every(row => stable(row) === stable(edition.models[row.id]))) continue;
      if (!manifest.assets.every(asset => base.assets.some(value => stable(asset) === stable(value))
        || stable(edition.projectionPictures?.[asset.path])===stable(asset)
        || manifest.models.some(row => (asset.kind === 'audio' && asset.path === row.path && asset.sha256 === row.sha256 && asset.bytes === row.bytes) || stable(row.wordPicture) === stable(asset)))) continue;
      let valid = true;
      for (const asset of manifest.assets) {
        const bytes = await storage.bytes(asset.sha256);
        if (!bytes || bytes.byteLength !== asset.bytes || await worldContentPacksSHA(bytes) !== asset.sha256) { valid = false; break; }
      }
      if (valid) return true;
    }
    return false;
  }
  const entries = Object.freeze([...sources.values()].map(row => row.edition));
  return Object.freeze({ resolve, entries, canEnter, revision, verifyManifest, completedPlace, updateManifest });
}
