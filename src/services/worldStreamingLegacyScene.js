import { worldStreamingNativeTextures } from './worldStreamingNative.js';
// Actual current-zone/cast/prop/player interfaces. Scene/menu/camera existence alone never proves readiness.
export function worldStreamingLegacyNative(scene,receipt) {
  worldStreamingNativeTextures(scene.textures,receipt);
  const player=scene.playerController?.getPlayer();
  if(scene.currentZone!==receipt.map||!player||!player.body||!Number.isFinite(player.x)||!Number.isFinite(player.y)||!scene.currentMapW||!scene.currentMapH)throw Error('Legacy native world is not usable');
  const allowed=new Set(receipt.keys);
  for(const display of scene.children?.list||[]){
    if(!display.texture)continue;
    const key=display.texture.key;
    if(key==='__DEFAULT'&&display.visible===false)continue;
    if(key.startsWith('panel-')&&scene.textures.exists(key))continue;
    if(!allowed.has(key)||!display.frame||!display.texture.frames?.[display.frame.name])throw Error('Legacy native display is outside the prepared closure: '+key);
  }
  if(scene.usingTiledMap&&!scene.currentTiledMap)throw Error('Actual Tiled world did not open');
  return {nativeSceneReady:true,map:receipt.map,position:{x:player.x,y:player.y}};
}
export async function worldStreamingLegacyTransition(scene,host,id,x,y) {
  // Existing authoritative exit/fast-travel gates must also be checked here before media/output.
  if(!host?.current || !host.canEnter(id,host.context()))throw Error('Legacy journey is not ready');
  const prior=host.current,player=scene.playerController.getPlayer(),old={map:scene.currentZone,x:player.x,y:player.y,frozen:scene.frozen,stamp:host.context()};
  const pin=Symbol('legacy-target');let receipt=null,drawn=false;
  scene.worldStreamingBusy=true;scene.frozen=true;
  try{
    const manifest=await host.selectManifest(id);receipt=await host.prepare(scene,manifest,{mapId:id,...host.avatar()});
    if(receipt.tiled)await host.prepareTiled(scene,receipt.tiled,manifest);
    if(!host.canEnter(id,host.context())||host.context()!==old.stamp||scene.currentZone!==old.map||player.x!==old.x||player.y!==old.y||scene.worldStreamingDisposed)throw Error('Legacy source/profile/pose changed before entry');
    host.cache.pin(pin,receipt.keys);drawn=true;scene.worldStreamingDeferredEffects=[];
    scene.loadZonePrepared(id,x,y);worldStreamingLegacyNative(scene,receipt);
    host.commit(scene,{map:id,x:scene.playerController.getPlayer().x,y:scene.playerController.getPlayer().y});
    host.cache.unpin(prior.pin);host.current={pin,receipt};host.cache.trim(receipt.keys);
    return receipt;
  }catch(error){host.cache.unpin(pin);if(drawn&&!scene.worldStreamingDisposed){scene.worldStreamingDeferredEffects=[];scene.loadZonePrepared(old.map,old.x,old.y);scene.worldStreamingDeferredEffects=[];worldStreamingLegacyNative(scene,prior.receipt);}if(receipt)host.cache.rollback(receipt.addedKeys);throw error;}
  finally{scene.worldStreamingBusy=false;scene.frozen=scene.worldStreamingDisposed?true:old.frozen;}
}
