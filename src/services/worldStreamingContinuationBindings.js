import {ZONES} from '../data/zones.js';
import {worldContentPacksSHA,worldContentPacksStableJSON} from './worldContentPacksManifest.js';
import {worldStreamingContinuationLetter} from './worldStreamingContinuationContracts.js';
// Authority is the existing actual normal/demo profile gate. This module cannot create pages, endings or mastery.
export function createWorldStreamingContinuationBindings({graph,world,host,authoriseActivity,letterFamiliar,profile,mode,readPaths}){
 if(!graph?.sourceOnly||graph.sourceCohort!==host.sourceCohort||[authoriseActivity,letterFamiliar,profile,mode,readPaths].some(f=>typeof f!=='function'))throw Error('Actual continuation edition/profile authority is missing');
 const id=(key,data)=>key==='InteriorScene'?'interior:'+data.interiorId:key==='CalligraphyScene'?'calligraphy:'+data.letterId:null;
 const canUse=(key,data,stamp)=>{
  const map=id(key,data),manifest=graph.manifests[map];
  if(!manifest||!['normal','demo'].includes(mode())||!['beginner','letters','reader'].includes(profile())||!host.current||stamp!==host.context()||!host.canEnter(world.currentZone,stamp)||!authoriseActivity(key,data,stamp,mode()))return false;
  if(key==='CalligraphyScene')return mode()==='demo'||letterFamiliar(data.letterId,stamp);
  if(key!=='InteriorScene')return false;
  const entry=graph.interiors[data.interiorId],player=world.playerController?.getPlayer(),door=ZONES[world.currentZone]?.interactables?.find(d=>d.id===data.id&&d.interiorId===data.interiorId);
  if(!entry?.supported||!entry.doors.some(d=>d.zone===world.currentZone&&d.id===data.id)||!door||!player||data.entryPosition?.x!==player.x||data.entryPosition?.y!==player.y)return false;
  // Mirror the real existing interactable range. Actual lock/unlock authority remains authoriseActivity, not this manifest.
  return Math.hypot(player.x-(door.x*64+32),player.y-(door.y*64+32))<128;
 };
 return {context:host.context,canUse,async selectActivity(key,data){if(!canUse(key,data,host.context()))throw Error('Actual activity access is absent');if(key==='CalligraphyScene'){const paths=await readPaths();if(await worldContentPacksSHA(new TextEncoder().encode(worldContentPacksStableJSON(paths)))!==graph.manifests[id(key,data)].activity.pathsContentSHA256)throw Error('Actual tracing source changed');worldStreamingContinuationLetter(paths,data.letterId);data.worldStreamingContinuationPaths=paths;}return graph.manifests[id(key,data)];}};
}
