import {
  worldContentPacksVerifyManifest,
  worldContentPacksCanonicalModelID,
} from './worldContentPacksManifest.js';
import { worldContentPacksRequired } from './worldContentPacksLoader.js';
export const WORLD_STREAMING_LIMITS = Object.freeze({
  residentBytes: 64 * 1024 * 1024,
  transactionBytes: 128 * 1024 * 1024,
  residentEntries: 256,
  transactionEntries: 512,
  encodedBytes: 32 * 1024 * 1024,
  timeoutMs: 15000,
});
export const worldStreamingCost = (a) => a.width * a.height * 4;
// Conservative decoded RGBA accounting is a bound, not a measured GPU/memory claim.
export async function worldStreamingSelection(manifest, selection, sourceCohort) {
  const m = await worldContentPacksVerifyManifest(manifest, manifest.version);
  if (m.sourceCohort !== sourceCohort) throw Error('Game media belongs to another source edition');
  const assets = worldContentPacksRequired(m, selection).filter((a) => a.kind === 'image');
  return Object.freeze({
    map: selection.mapId,
    version: m.version,
    sourceCohort,
    assets,
    keys: assets.map((a) => a.key),
    decodedBytes: assets.reduce((n, a) => n + worldStreamingCost(a), 0),
    encodedBytes: assets.reduce((n, a) => n + a.bytes, 0),
    nativePeopleAtlas: m.nativePeopleAtlas,
    modelIDs: (selection.models || []).map(worldContentPacksCanonicalModelID),
  });
}
// Resolve actual projected art explicitly. A new unregistered dynamic state fails closed.
export function worldStreamingProjectedPictures(map) {
  if (!map || !Array.isArray(map.sprites) || !Array.isArray(map.people))
    throw Error('A projected native map is required');
  return [
    ...new Set([
      ...map.sprites.map((s) => 'opening:' + s.asset),
      ...map.people.filter((p) => p.poseAsset).map((p) => 'opening:' + p.poseAsset),
      'opening:ground:' + map.id + (map.groundState === 'wet' ? ':wet' : ''),
      'opening:people',
    ]),
  ];
}
