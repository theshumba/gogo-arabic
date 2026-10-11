import { worldContentPacksVerifyManifest, worldContentPacksStableJSON as stable, worldContentPacksSHA } from './worldContentPacksManifest.js';
import { nativeRuntimeEditionCanEnter } from './nativeRuntimeEditionAccess.js';
// A same-profile public save stays authoritative. This guard reads, never grants access or progress.
export async function nativeOfflineIntegrationCompletedPlace({ edition, storage, state, demo, map }) {
  if (!nativeRuntimeEditionCanEnter(edition, map, state, demo)) return false;
  const base = edition.packs[edition.maps[map]?.district];
  if (!base) return false;
  const pack = (await storage.read()).packs[base.id];
  for (const manifest of [pack?.active, pack?.previous]) {
    if (manifest?.sourceCohort !== edition.sourceCohort || stable(manifest.maps) !== stable(base.maps) || stable(manifest.nativePeopleAtlas) !== stable(base.nativePeopleAtlas)) continue;
    await worldContentPacksVerifyManifest(manifest, manifest.version);
    if (!base.assets.every(a => manifest.assets.some(b => stable(a) === stable(b)))) continue;
    if (!manifest.models.every(row => stable(row) === stable(edition.models[row.id]))) continue;
    if (!manifest.assets.every(a => base.assets.some(b => stable(a) === stable(b)) || manifest.models.some(row => a.path === row.path && a.sha256 === row.sha256 && a.bytes === row.bytes && a.kind === 'audio' || stable(row.wordPicture) === stable(a)))) continue;
    let valid = true;
    for (const asset of manifest.assets) {
      const bytes = await storage.bytes(asset.sha256);
      if (!bytes || bytes.byteLength !== asset.bytes || await worldContentPacksSHA(bytes) !== asset.sha256) { valid = false; break; }
    }
    if (valid) return true;
  }
  return false;
}
export async function nativeOfflineIntegrationUpdateManifest(edition, state, demo, map, ids = []) {
  if (!nativeRuntimeEditionCanEnter(edition, map, state, demo)) throw Error('The actual saved place is not available in this edition');
  ids = [...new Set(ids)].sort();
  if (ids.length > 64 || ids.some(id => !edition.maps[map].models.includes(id))) throw Error('Choose current-place teaching models only');
  const { version, ...body } = edition.packs[edition.maps[map].district];
  const assets = body.assets.map(a => structuredClone(a)), models = ids.map(id => edition.models[id]);
  for (const row of models) {
    if (row.wordPicture && !assets.some(a => a.path === row.wordPicture.path)) assets.push(structuredClone(row.wordPicture));
    if (!assets.some(a => a.path === row.path)) assets.push({ path: row.path, bytes: row.bytes, sha256: row.sha256, kind: 'audio' });
  }
  const next = { ...body, assets, models, bytes: assets.reduce((n, a) => n + a.bytes, 0) };
  return worldContentPacksVerifyManifest({ ...next, version: await worldContentPacksSHA(new TextEncoder().encode(stable(next))) }, await worldContentPacksSHA(new TextEncoder().encode(stable(next))));
}
