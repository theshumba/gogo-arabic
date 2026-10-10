// Unregistered parent interfaces. No shared action import or direct store mutation.
import {freshCoastalBoatyard,coastalBoatyardConversation} from './coastalBoatyard.js';
import {coastalBoatyardCommandResult} from './coastalBoatyardSave.js';
import {coastalBoatyardAvailable,canonicalCoastalBoatyardCommand} from './coastalBoatyardCommands.js';
import {coastalBoatyardReadiness,COASTAL_BOATYARD_TRIAL} from './coastalBoatyardReadiness.js';
import {coastalBoatyardAudioBinding} from './coastalBoatyardAudio.js';
import {coastalBoatyardTeachingDefinition} from './coastalBoatyardTeaching.js';
import {COASTAL_BOATYARD_WORDS} from './coastalBoatyardWords.js';
import {projectCoastalBoatyardSpace} from './coastalBoatyardProjection.js';

export const COASTAL_BOATYARD_REPLACE_LEAF='coastalBoatyard/replaceValidatedLeaf';
export function coastalBoatyardCommandAction(event,physical,{demo=false,replaceLeaf}={}){
 return(dispatch,getState)=>{
  if(typeof replaceLeaf!=='function'||!physical?.player||!Object.hasOwn(physical,'playerTarget')||!Array.isArray(physical.entityTargets))return false;
  const current=getState(),o=demo?current.demo?.opening:current.opening;
  if(physical.player.map!==o?.map||physical.player.x!==o.position?.x||physical.player.y!==o.position?.y)return false;
  const c=coastalBoatyardConversation(current.oasisJourney?.coastalBoatyard||freshCoastalBoatyard());
  if(c&&physical.entityTargets.some(t=>t.map===c.map&&(t.id===c.person||t.person===c.person)))return false;
  const leaf=coastalBoatyardCommandResult(current,event,{demo,physical});if(!leaf)return false;
  dispatch(replaceLeaf(leaf,{demo}));return true;
 };
}
export function coastalBoatyardTrialAction(payload,{startTrial,demo=false,physical}={}){
 return(dispatch,getState)=>{
  const state=getState();if(demo||typeof startTrial!=='function'||!coastalBoatyardReadiness(state).ready||state.opening?.trial?.status==='active')return false;
  if(!physical?.player||physical.player.map!==state.opening.map||physical.player.x!==state.opening.position?.x||physical.player.y!==state.opening.position?.y||physical.playerTarget||!Array.isArray(physical.entityTargets)||!canonicalCoastalBoatyardCommand(state,{type:'return',id:'mentor'},false,physical))return false;
  if(payload?.district!=='coastalBoatyard'||!Array.isArray(payload.words)||payload.words.length!==COASTAL_BOATYARD_TRIAL.words.length||new Set(payload.words).size!==payload.words.length||payload.words.some(id=>!COASTAL_BOATYARD_TRIAL.words.includes(id))||typeof payload.token!=='string'||!payload.token.length||!Number.isFinite(payload.at)||typeof payload.calm!=='boolean')return false;
  dispatch(startTrial({...payload,words:[...payload.words]}));return true;
 };
}
// Call inside the real scene callback, freshly, immediately before central command dispatch.
export function coastalBoatyardPhysicalSnapshot(scene,entityProviders=[]){
 const map=scene?.map,walker=scene?.walker;if(!map||!walker||!Array.isArray(entityProviders))return null;
 const p=walker.position,target=walker.motion?.to;
 if(!p||!Number.isFinite(p.x)||!Number.isFinite(p.y))return null;
 const entityTargets=[];
 for(const[id,w]of scene.workers?.walkers||[])if(w.motion?.to)entityTargets.push({id,map:map.id,...w.motion.to});
 for(const provider of entityProviders){if(typeof provider?.physical!=='function')return null;const live=provider.physical();if(!Array.isArray(live?.entityTargets))return null;entityTargets.push(...live.entityTargets);}
 return {map:map.id,player:{map:map.id,...p},playerTarget:target?{map:map.id,...target}:null,entityTargets:entityTargets.map(t=>({...t,map:t.map||map.id}))};
}
export function coastalBoatyardBoundAudio(audio,manifest){
 return {play(id){const b=coastalBoatyardAudioBinding(id,manifest);if(!b||typeof audio?.play!=='function')return Promise.reject(Error('The exact Boatyard voice binding is not available.'));return audio.play(b.audioId);},stop(){audio?.stop?.();}};
}
export function coastalBoatyardRegisteredWord(id,registeredWords){
 if(!COASTAL_BOATYARD_WORDS[id])return registeredWords?.[id]||null;
 const expected=coastalBoatyardTeachingDefinition(id),actual=registeredWords?.[id];
 return actual&&Object.entries(expected).every(([k,v])=>actual[k]===v)?actual:null;
}
export function coastalBoatyardMomentAllowed(root,moment,{demo=false}={}){
 const leaf=root.oasisJourney?.coastalBoatyard||freshCoastalBoatyard(),o=demo?root.demo?.opening:root.opening;
 const space=projectCoastalBoatyardSpace(o?.map,leaf.work);
 return Boolean(space&&moment?.map===o.map&&coastalBoatyardAvailable(root,demo)&&[...space.people,...space.objects].some(x=>x.id===moment.id));
}
