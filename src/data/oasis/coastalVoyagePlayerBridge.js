// Unregistered parent interfaces. No shared action import or direct store mutation.
import {freshCoastalVoyage,coastalVoyageConversation,COASTAL_VOYAGE_RETURNS} from './coastalVoyage.js';
import {coastalVoyageCommandResult} from './coastalVoyageSave.js';
import {coastalVoyageAvailable,canonicalCoastalVoyageCommand} from './coastalVoyageCommands.js';
import {coastalVoyageReadiness,COASTAL_VOYAGE_TRIAL} from './coastalVoyageReadiness.js';
import {coastalVoyageAudioBinding} from './coastalVoyageAudio.js';
import {coastalVoyageTeachingDefinition} from './coastalVoyageTeaching.js';
import {COASTAL_VOYAGE_WORDS} from './coastalVoyageWords.js';
import {projectCoastalVoyageSpace} from './coastalVoyageProjection.js';

export const COASTAL_VOYAGE_REPLACE_LEAF='coastalVoyage/replaceValidatedLeaf';
export function coastalVoyageCommandAction(event,physical,{demo=false,replaceLeaf}={}){
 return(dispatch,getState)=>{
  if(typeof replaceLeaf!=='function'||!physical?.player||!Object.hasOwn(physical,'playerTarget')||!Array.isArray(physical.entityTargets))return false;
  const current=getState(),o=demo?current.demo?.opening:current.opening;
  if(physical.player.map!==o?.map||physical.player.x!==o.position?.x||physical.player.y!==o.position?.y)return false;
  const c=coastalVoyageConversation(current.oasisJourney?.coastalVoyage||freshCoastalVoyage());
  const actor=c?.person||(event.type==='start'?'coastalVoyageZaki':event.type==='meet'?event.person:event.type==='return'?COASTAL_VOYAGE_RETURNS[event.id]:event.type==='personal'?'coastalVoyageSafiya':null);
  if(actor&&physical.entityTargets.some(t=>t.map===o.map&&(t.id===actor||t.person===actor)))return false;
  const leaf=coastalVoyageCommandResult(current,event,{demo,physical});if(!leaf)return false;
  dispatch(replaceLeaf(leaf,{demo}));return true;
 };
}
export function coastalVoyageTrialAction(payload,{startTrial,demo=false,physical}={}){
 return(dispatch,getState)=>{
  const state=getState();if(demo||typeof startTrial!=='function'||!coastalVoyageReadiness(state).ready||state.opening?.trial?.status==='active')return false;
  if(!physical?.player||physical.player.map!==state.opening.map||physical.player.x!==state.opening.position?.x||physical.player.y!==state.opening.position?.y||physical.playerTarget||!Array.isArray(physical.entityTargets)||!canonicalCoastalVoyageCommand(state,{type:'return',id:'mentor',line:'cvCheckThenArrange'},false,physical))return false;
  if(physical.entityTargets.some(t=>t.map===state.opening.map&&(t.id==='coastalVoyageSafiya'||t.person==='coastalVoyageSafiya')))return false;
  if(payload?.district!=='coastalVoyage'||!Array.isArray(payload.words)||payload.words.length!==COASTAL_VOYAGE_TRIAL.words.length||new Set(payload.words).size!==payload.words.length||payload.words.some(id=>!COASTAL_VOYAGE_TRIAL.words.includes(id))||typeof payload.token!=='string'||!payload.token.length||!Number.isFinite(payload.at)||payload.calm!==true)return false;
  dispatch(startTrial({...payload,words:[...payload.words]}));return true;
 };
}
// Call inside the real scene callback, freshly, immediately before central command dispatch.
export function coastalVoyagePhysicalSnapshot(scene,entityProviders=[]){
 const map=scene?.map,walker=scene?.walker;if(!map||!walker||!Array.isArray(entityProviders))return null;
 const p=walker.position,target=walker.motion?.to;
 if(!p||!Number.isFinite(p.x)||!Number.isFinite(p.y))return null;
 const entityTargets=[];
 for(const[id,w]of scene.workers?.walkers||[])if(w.motion?.to)entityTargets.push({id,map:map.id,...w.motion.to});
 for(const provider of entityProviders){if(typeof provider?.physical!=='function')return null;const live=provider.physical();if(!Array.isArray(live?.entityTargets))return null;entityTargets.push(...live.entityTargets);}
 return {map:map.id,player:{map:map.id,...p},playerTarget:target?{map:map.id,...target}:null,entityTargets:entityTargets.map(t=>({...t,map:t.map||map.id}))};
}
export function coastalVoyageBoundAudio(audio,manifest){
 return {play(id){const b=coastalVoyageAudioBinding(id,manifest);if(!b||typeof audio?.play!=='function')return Promise.reject(Error('The exact Voyage voice binding is not available.'));return audio.play(b.audioId);},stop(){audio?.stop?.();}};
}
export function coastalVoyageRegisteredWord(id,registeredWords){
 if(!COASTAL_VOYAGE_WORDS[id])return registeredWords?.[id]||null;
 const expected=coastalVoyageTeachingDefinition(id),actual=registeredWords?.[id];
 return actual&&Object.entries(expected).every(([k,v])=>actual[k]===v)?actual:null;
}
export function coastalVoyageMomentAllowed(root,moment,{demo=false}={}){
 const leaf=root.oasisJourney?.coastalVoyage||freshCoastalVoyage(),o=demo?root.demo?.opening:root.opening;
 const space=projectCoastalVoyageSpace(o?.map,leaf.work);
 return Boolean(space&&moment?.map===o.map&&coastalVoyageAvailable(root,demo)&&[...space.people,...space.objects].some(x=>x.id===moment.id));
}

export function coastalVoyageMomentTarget(moment,leaf){const space=projectCoastalVoyageSpace(moment?.map,leaf?.work),support=space?.objects.find(o=>o.id===moment.id),id=support?.coastalVoyageMomentId;if(!id)return moment;const target=space.objects.find(o=>o.id===id&&o.on===support.id);return target?{...moment,...target,map:moment.map}:null;}
