import { worldStreamingNativeTextures } from './worldStreamingNative.js';
// Actual current-zone/cast/prop/player interfaces. Scene/menu/camera existence alone never proves readiness.
export function worldStreamingLegacyNative(scene, receipt) {
  worldStreamingNativeTextures(scene.textures, receipt);
  const player = scene.playerController?.getPlayer();
  if (
    scene.currentZone !== receipt.map ||
    !player ||
    !player.body ||
    !Number.isFinite(player.x) ||
    !Number.isFinite(player.y) ||
    !scene.currentMapW ||
    !scene.currentMapH
  )
    throw Error('Legacy native world is not usable');
  const allowed = new Set(receipt.keys);
  for (const display of scene.children?.list || []) {
    if (!display.texture) continue;
    const key = display.texture.key;
    if (key === '__DEFAULT' && display.visible === false) continue;
    if (key.startsWith('panel-') && scene.textures.exists(key)) continue;
    if (!allowed.has(key) || !display.frame || !display.texture.frames?.[display.frame.name])
      throw Error('Legacy native display is outside the prepared closure: ' + key);
  }
  if (scene.usingTiledMap && !scene.currentTiledMap) throw Error('Actual Tiled world did not open');
  return { nativeSceneReady: true, map: receipt.map, position: { x: player.x, y: player.y } };
}
export async function worldStreamingLegacyTransition(scene, host, id, x, y) {
  // Existing authoritative exit/fast-travel gates must also be checked here before media/output.
  if (
    scene.worldStreamingBusy ||
    scene.worldStreamingRecoveryFailed ||
    !host?.current ||
    !host.canEnter(id, host.context())
  )
    throw Error('Legacy journey is not ready');
  const prior = host.current,
    player = scene.playerController.getPlayer(),
    old = {
      map: scene.currentZone,
      x: player.x,
      y: player.y,
      frozen: scene.frozen,
      stamp: host.context(),
    };
  const pin = Symbol('legacy-target');
  let receipt = null,
    drawn = false,
    committed = false;
  const generation = host.generation?.();
  scene.worldStreamingBusy = true;
  scene.frozen = true;
  try {
    const manifest = await host.selectManifest(id);
    if (
      scene.worldStreamingDisposed ||
      generation !== host.generation?.() ||
      host.context() !== old.stamp ||
      !host.canEnter(id, host.context())
    )
      throw Error('Legacy journey changed before preparation');
    receipt = await host.prepare(scene, manifest, { mapId: id, ...host.avatar() });
    if (receipt.tiled) await host.prepareTiled(scene, receipt.tiled, manifest);
    if (
      generation !== host.generation?.() ||
      !host.canEnter(id, host.context()) ||
      host.context() !== old.stamp ||
      scene.currentZone !== old.map ||
      player.x !== old.x ||
      player.y !== old.y ||
      scene.worldStreamingDisposed
    )
      throw Error('Legacy source/profile/pose changed before entry');
    host.cache.pin(pin, receipt.keys);
    drawn = true;
    scene.worldStreamingDeferredEffects = [];
    scene.loadZonePrepared(id, x, y);
    worldStreamingLegacyNative(scene, receipt);
    host.commit(scene, {
      map: id,
      x: scene.playerController.getPlayer().x,
      y: scene.playerController.getPlayer().y,
    });
    committed = true;
    host.cache.unpin(prior.pin);
    host.current = { pin, receipt };
    try {
      host.cache.trim(receipt.keys);
    } catch (error) {
      scene.worldStreamingCleanupError = error;
    }
    return receipt;
  } catch (error) {
    if (committed) throw error;
    const failures = [error];
    host.cache.unpin(pin);
    try {
      if (drawn && !scene.worldStreamingDisposed) {
        scene.worldStreamingDeferredEffects = [];
        scene.loadZonePrepared(old.map, old.x, old.y);
        scene.worldStreamingDeferredEffects = [];
        worldStreamingLegacyNative(scene, prior.receipt);
      }
    } catch (recoveryError) {
      scene.worldStreamingRecoveryFailed = true;
      failures.push(recoveryError);
    }
    try {
      if (receipt) host.cache.rollback(receipt.addedKeys);
    } catch (cleanupError) {
      failures.push(cleanupError);
    }
    if (failures.length > 1)
      throw new AggregateError(
        failures,
        'Legacy streaming failed; recovery or cleanup needs a fresh document'
      );
    throw error;
  } finally {
    scene.worldStreamingBusy = false;
    scene.frozen =
      scene.worldStreamingDisposed || scene.worldStreamingRecoveryFailed ? true : old.frozen;
  }
}
