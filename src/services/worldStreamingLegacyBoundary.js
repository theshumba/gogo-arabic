import { worldStreamingNativeTextures } from './worldStreamingNative.js';
// Shared candidates fail before unsupported scene/audio/render effects, never silently load the catalogue.
export function worldStreamingLegacySubscene(scene, key, data = {}) {
  const host = scene.registry?.get('worldStreamingLegacyHost');
  if (
    !host?.current ||
    scene.worldStreamingDisposed ||
    scene.worldStreamingBusy ||
    typeof host.admitSubscene !== 'function'
  )
    throw Error('Finite legacy subscene adapter is not integrated: ' + key);
  // A future adapter must pin verified subscene media beside the still-usable world and validate its native creation.
  return host.admitSubscene(scene, key, data);
}
export function worldStreamingLegacyPictureChange(scene, keys) {
  if (Array.isArray(keys) && keys.length === 0) return true;
  const host = scene.registry?.get('worldStreamingLegacyHost'),
    receipt = host?.current?.receipt;
  if (
    !receipt ||
    scene.worldStreamingDisposed ||
    scene.worldStreamingBusy ||
    keys.some((key) => !key || !receipt.keys.includes(key))
  )
    throw Error('Finite appearance/equipment media is not activated');
  worldStreamingNativeTextures(scene.textures, receipt);
  return true;
}
