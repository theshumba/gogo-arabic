import {OPENING_PLACEMENTS} from '../opening/placements.js';
import {professionDepthScene,professionDepthProject,professionDepthMoment,professionDepthTarget} from './professionDepthScene.js';
import {professionDepthPlayerRoot} from './professionDepthIntegration.js';
import {professionDepthSnapshot} from './professionDepthPhysical.js';
import {professionDepthBindRigs,professionDepthDestroyRigs,professionDepthDrawRide} from './professionDepthRenderer.js';
import {PROFESSION_DEPTH_ART} from './professionDepthArt.js';
import {PROFESSION_DEPTH_FISHING_ART,professionDepthDrawFishing} from './professionDepthFishing.js';
import {PROFESSION_DEPTH_MOUNT_DEFINITION,professionDepthRideMoveAllowed,professionDepthMountedWarpAllowed} from './professionDepthRiding.js';
import {PROFESSION_DEPTH_PATHS} from './professionDepthDefinitions.js';

export const PROFESSION_DEPTH_COMPLETE_PREVIEW_ART=Object.freeze([
  ...Object.entries({...PROFESSION_DEPTH_ART,...PROFESSION_DEPTH_FISHING_ART}).map(([asset,definition])=>Object.freeze({asset,key:'opening:'+asset,file:asset+'.png',width:definition.w,height:definition.h,frames:1,frameWidth:definition.w,frameHeight:definition.h})),
  Object.freeze({asset:'professionDepth-amal-horse',key:'opening:professionDepth-amal-horse',file:'professionDepth-amal-horse.png',width:128,height:160,frames:16,frameWidth:32,frameHeight:40})
]);
export function professionDepthCompletePreviewPlayer(root,{demo=false}={}){return professionDepthPlayerRoot(root,{demo});}
export function professionDepthCompletePreviewMoment(moment,state){
  if(!moment||!state||!Object.hasOwn(professionDepthScene().candidate.maps,moment.map))return null;
  const result=professionDepthMoment(moment,state);
  return result&&Object.hasOwn(PROFESSION_DEPTH_PATHS,result.professionDepthPath)?result:null;
}
export function professionDepthCompletePreviewMap(map,state){
  if(!map||!state||!Object.hasOwn(OPENING_PLACEMENTS.maps,map.id))return null;
  const compiled=professionDepthScene().candidate.maps[map.id],prior=OPENING_PLACEMENTS.maps[map.id],next={...map};
  for(const field of ['sprites','supports','collision','interactions']){
    const owned=row=>(row.objectId||row.id)?.startsWith('professionDepth-');
    const additions=compiled[field].slice(prior[field].length).filter(owned);
    next[field]=[...map[field].filter(row=>!owned(row)),...additions];
  }
  return professionDepthProject(next,state);
}
export function professionDepthCompletePreviewPreload(scene,assetRoot){
  for(const row of PROFESSION_DEPTH_COMPLETE_PREVIEW_ART){
    if(row.frames>1)scene.load.spritesheet(row.key,assetRoot+row.file,{frameWidth:row.frameWidth,frameHeight:row.frameHeight});
    else scene.load.image(row.key,assetRoot+row.file);
  }
}
export function professionDepthCompletePreviewRigAssets(mapId,state){
  if(!Object.hasOwn(OPENING_PLACEMENTS.maps,mapId))return null;
  if(!['northroad','pondedge'].includes(mapId))return [];
  // The unchanged two-rig binder creates both invisible Images. The fish is a
  // held alternate only after the one physical catch has been acknowledged.
  return ['professionDepth-amal-horse','professionDepth-rod',...(mapId==='pondedge'&&state?.paths.cook.fishing.phase==='landed'?['professionDepth-fish']:[])];
}
export function professionDepthCompletePreviewPhysical(scene,root){
  if(!scene?.map||!scene.walker||scene.walker.motion||scene.walker.path?.length||scene.loadFailed||scene.worldStreamingBusy||scene.worldStreamingDisposed||root?.time?.isPaused||globalThis.document?.hidden)return null;
  const providers=[];
  // Actual worker walker reservations, including the Farm Joinery workers.
  for(const key of ['animalWorkers','workshopWorkers','harvestWorkers','campWorkers','herdsWorkers','weaversWorkers','storiesWorkers','starsGuide','passGuide','shelterWorkers','weatherWorkers','hearthWorkers','healerWorkers','arrivalTraveller','departureCompanion']){
    const worker=scene[key];if(!(worker?.walkers instanceof Map))continue;
    providers.push({physical(){const entityTargets=[];for(const[id,walker]of worker.walkers){
      const map=worker.maps?.get(id)||worker.snapshot?.(id)?.map||scene.map.id;
      if(map===scene.map.id&&walker.motion?.to)entityTargets.push({id,map,...walker.motion.to});
    }return {entityTargets};}});
  }
  return professionDepthSnapshot(scene,providers);
}
export function professionDepthCompletePreviewWarpAllowed(scene,id,root,{demo=false}={}){
  if(!Object.hasOwn(OPENING_PLACEMENTS.maps,id))return false;
  const player=professionDepthCompletePreviewPlayer(root,{demo});
  if(!player)return false;
  return professionDepthMountedWarpAllowed(player.professionDepth)||!scene.map&&id==='northroad';
}
export function professionDepthCompletePreviewBind(scene,getRoot,{demo=false}={}){
  if(typeof getRoot!=='function'||!scene.walker)throw Error('Actual profession scene connection required');
  if(['northroad','pondedge'].includes(scene.map.id))professionDepthBindRigs(scene);
  const walker=scene.walker,blocked=walker.blocked,step=walker.step;
  const state=()=>professionDepthCompletePreviewPlayer(getRoot(),{demo}).professionDepth;
  const reservations=()=>professionDepthCompletePreviewPhysical(scene,getRoot())?.entityTargets||[];
  // BFS checks a conservative three-square mounted footprint; each actual
  // movement still uses the frozen from/to guard, so jumps/warps cannot bypass it.
  walker.blocked=(x,y)=>blocked(x,y)||state().paths.builder.riding.mounted&&
    !professionDepthRideMoveAllowed(state(),scene.map,{x:x-1,y},{x,y},reservations());
  walker.step=function(direction,running){
    if(this.motion||!['up','down','left','right'].includes(direction))return false;
    const to=this.destination(this.position,direction);
    if(!professionDepthRideMoveAllowed(state(),scene.map,this.position,to,reservations())){this.path=[];this.bumpMs=1000*32/60;return false;}
    return step.call(this,direction,running);
  };
  scene.professionDepthCompletePreviewRestoreWalker=()=>{walker.blocked=blocked;walker.step=step;};
}
export function professionDepthCompletePreviewDraw(scene,root,{demo=false}={}){
  if(!scene.professionDepthRigs)return false;
  const player=professionDepthCompletePreviewPlayer(root,{demo});if(!player)return false;
  const mounted=professionDepthDrawRide(scene,scene.professionDepthRigs.ride,player.professionDepth,PROFESSION_DEPTH_MOUNT_DEFINITION);
  scene.playerArt.setVisible(!mounted);professionDepthDrawFishing(scene,scene.professionDepthRigs.fishing,player.professionDepth);
  if(mounted)for(const key of ['breadArt','waterArt','harvestArt','honeyArt','farmProduceArt','orchardArt','workshopArt'])scene[key]?.setVisible(false);
  return true;
}
export function professionDepthCompletePreviewDestroy(scene){
  scene.professionDepthCompletePreviewRestoreWalker?.();delete scene.professionDepthCompletePreviewRestoreWalker;
  professionDepthDestroyRigs(scene);
}
export function professionDepthCompletePreviewGuide(scene,path,state){
  if(!Object.hasOwn(PROFESSION_DEPTH_PATHS,path)||!state?.paths?.[path])return null;
  const target=professionDepthTarget(state,path);
  if(scene.map?.id!==target.map)return {map:target.map,name:professionDepthScene().candidate.maps[target.map].name};
  scene.tap(target.x,target.y);return {map:target.map,name:scene.map.name};
}
