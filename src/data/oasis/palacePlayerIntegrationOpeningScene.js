// Root installs these hooks inside the existing native OpeningScene after real registration.
import{palaceAudiencePhysicalSnapshot}from'./palaceAudiencePlayerBridge.js';import{palacePlayerProjectMap,palacePlayerDrawCarry,PALACE_PLAYER_PRELOAD,palacePlayerWarpAllowed}from'./palacePlayerIntegrationScene.js';import{palacePlayerModuleForMap}from'./palacePlayerIntegrationRegistry.js';import{palacePlayerNormalizeMoment}from'./palacePlayerIntegrationTargets.js';
export function palacePlayerNativeScene(scene,getRoot,{demo=false,entityProviders=[]}={}){
 if(typeof getRoot!=='function')throw Error('Actual store provider required');
 return{
  preload(){for(const id of PALACE_PLAYER_PRELOAD)scene.load.image('opening:'+id,`assets/opening/${id}.png`);},
  project(map){return palacePlayerProjectMap(map,getRoot(),{demo});},
  physical(){return palaceAudiencePhysicalSnapshot(scene,entityProviders);},
  moment(interaction){if(!palacePlayerModuleForMap(scene.map?.id))return null;return palacePlayerNormalizeMoment({...interaction,map:scene.map.id},getRoot());},
  warp(interaction){return palacePlayerWarpAllowed(getRoot(),scene.map.id,interaction,{demo});},
  draw(sprite){return palacePlayerDrawCarry(scene,sprite,getRoot(),{demo});},
 };
}
