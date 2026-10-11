import {worldStreamingContinuationDisplays} from './worldStreamingContinuationDisplays.js';
import {worldStreamingNativeTextures} from './worldStreamingNative.js';
// Invoked by prepared create(), before visited/reward/practice/FSM effects. CREATE alone is insufficient for async create().
export function worldStreamingContinuationReady(scene,ticket,kind){
 if(!ticket||typeof ticket.assertCurrent!=='function')throw Error('Prepared activity lease is missing');
 ticket.assertCurrent();worldStreamingNativeTextures(scene.textures,ticket.receipt);
 worldStreamingContinuationDisplays(scene,ticket.receipt);
 if(kind==='interior'){
  const player=scene.playerController?.getPlayer();
  if(scene.interiorId!==ticket.receipt.activity.id||!player?.body||!scene.mapLoader?.wallGroup||!Number.isFinite(player.x)||!Number.isFinite(player.y)||player.x<0||player.y<0||player.x>=scene.currentMapW*64||player.y>=scene.currentMapH*64)throw Error('Actual interior did not become usable');
 }else if(kind==='calligraphy'){
  if(scene._letterId!==ticket.receipt.activity.id||!scene._referencePaths?.[scene._letterId]||!scene._graphics||!scene._referenceGraphics)throw Error('Actual tracing scene did not become usable');
 }else if(kind==='battle'){
  if(!scene.sprites?.playerSprite||scene.sprites.enemySprites.length!==ticket.receipt.activity.actors.length)throw Error('Actual bounded encounter did not become usable');
 }else throw Error('Unsupported prepared activity');
 ticket.ready(scene);return {nativeSceneReady:true,grantsLearning:false};
}
export function worldStreamingContinuationLaunch(world,key,data,ticket){
 const stack=world.sceneStackManager;
 if(!stack||stack.depth||!world.sys.isActive())throw Error('Existing world stack cannot admit this activity');
 const priorFrozen=world.frozen;let returned=false;
 const stop=()=>{
  if(returned)return;const scene=world.scene.get(key),manager=world.scene.manager;
  if(!scene?.sys?.events||typeof manager?.stop!=='function'||typeof manager.resume!=='function')throw Error('Actual scene shutdown binding is missing');
  let ended=false;const acknowledge=()=>{ended=true;};scene.sys.events.once('shutdown',acknowledge);
  try{
   scene.shutdown?.();manager.stop(key); // Installed public synchronous stop emits actual SHUTDOWN and destroys scene displays.
   if(!ended)throw Error('Actual activity shutdown was not acknowledged');
   manager.resume(world.scene.key);world.frozen=priorFrozen;stack._stack.pop();returned=true;
  }catch(error){world.worldStreamingRecoveryFailed=true;throw error;}
  finally{scene.sys.events.off('shutdown',acknowledge);}
 };

 stack._stack.push(world.scene.key);world.frozen=true;world.scene.pause();
 try{world.scene.launch(key,{...ticket.data,returnSceneKey:world.scene.key,worldStreamingContinuationTicket:ticket});}
 catch(error){stop();throw error;}
 return stop;
}
