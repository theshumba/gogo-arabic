// Unregistered parent interfaces. No shared action import or direct store mutation.
import {freshCoastalIslets,coastalIsletsConversation,COASTAL_ISLETS_RETURNS} from './coastalIslets.js';
import {coastalIsletsCommandResult} from './coastalIsletsSave.js';
import {coastalIsletsAvailable,canonicalCoastalIsletsCommand} from './coastalIsletsCommands.js';
import {coastalIsletsReadiness,COASTAL_ISLETS_TRIAL} from './coastalIsletsReadiness.js';
import {coastalIsletsAudioBinding} from './coastalIsletsAudio.js';
import {coastalIsletsTeachingDefinition} from './coastalIsletsTeaching.js';
import {COASTAL_ISLETS_WORDS} from './coastalIsletsWords.js';
import {projectCoastalIsletsSpace} from './coastalIsletsProjection.js';

export const COASTAL_ISLETS_REPLACE_LEAF='coastalIslets/replaceValidatedLeaf';
export function coastalIsletsCommandAction(event,physical,{demo=false,replaceLeaf}={}){
 return(dispatch,getState)=>{
  if(typeof replaceLeaf!=='function'||!physical?.player||!Object.hasOwn(physical,'playerTarget')||!Array.isArray(physical.entityTargets))return false;
  const current=getState(),o=demo?current.demo?.opening:current.opening;
  if(physical.player.map!==o?.map||physical.player.x!==o.position?.x||physical.player.y!==o.position?.y)return false;
  const c=coastalIsletsConversation(current.oasisJourney?.coastalIslets||freshCoastalIslets());
  const actor=c?.person||(event.type==='start'?'coastalIsletsMays':event.type==='meet'?event.person:event.type==='return'?COASTAL_ISLETS_RETURNS[event.id]:event.type==='personal'?'coastalIsletsQasim':null);
  if(actor&&physical.entityTargets.some(t=>t.map===o.map&&(t.id===actor||t.person===actor)))return false;
  const leaf=coastalIsletsCommandResult(current,event,{demo,physical});if(!leaf)return false;
  dispatch(replaceLeaf(leaf,{demo}));return true;
 };
}
export function coastalIsletsTrialAction(payload,{startTrial,demo=false,physical}={}){
 return(dispatch,getState)=>{
  const state=getState();if(demo||typeof startTrial!=='function'||!coastalIsletsReadiness(state).ready||state.opening?.trial?.status==='active')return false;
  if(!physical?.player||physical.player.map!==state.opening.map||physical.player.x!==state.opening.position?.x||physical.player.y!==state.opening.position?.y||physical.playerTarget||!Array.isArray(physical.entityTargets)||!canonicalCoastalIsletsCommand(state,{type:'return',id:'mentor',line:'ciMooredOnly'},false,physical))return false;
  if(physical.entityTargets.some(t=>t.map===state.opening.map&&(t.id==='coastalIsletsQasim'||t.person==='coastalIsletsQasim')))return false;
  if(payload?.district!=='coastalIslets'||!Array.isArray(payload.words)||payload.words.length!==COASTAL_ISLETS_TRIAL.words.length||new Set(payload.words).size!==payload.words.length||payload.words.some(id=>!COASTAL_ISLETS_TRIAL.words.includes(id))||typeof payload.token!=='string'||!payload.token.length||!Number.isFinite(payload.at)||typeof payload.calm!=='boolean')return false;
  dispatch(startTrial({...payload,words:[...payload.words]}));return true;
 };
}
// Call inside the real scene callback, freshly, immediately before central command dispatch.
export function coastalIsletsPhysicalSnapshot(scene,entityProviders=[]){
 const map=scene?.map,walker=scene?.walker;if(!map||!walker||!Array.isArray(entityProviders))return null;
 const p=walker.position,target=walker.motion?.to;
 if(!p||!Number.isFinite(p.x)||!Number.isFinite(p.y))return null;
 const entityTargets=[];
 for(const[id,w]of scene.workers?.walkers||[])if(w.motion?.to)entityTargets.push({id,map:map.id,...w.motion.to});
 for(const provider of entityProviders){if(typeof provider?.physical!=='function')return null;const live=provider.physical();if(!Array.isArray(live?.entityTargets))return null;entityTargets.push(...live.entityTargets);}
 return {map:map.id,player:{map:map.id,...p},playerTarget:target?{map:map.id,...target}:null,entityTargets:entityTargets.map(t=>({...t,map:t.map||map.id}))};
}
export function coastalIsletsBoundAudio(audio,manifest){
 return {play(id){const b=coastalIsletsAudioBinding(id,manifest);if(!b||typeof audio?.play!=='function')return Promise.reject(Error('The exact Islets voice binding is not available.'));return audio.play(b.audioId);},stop(){audio?.stop?.();}};
}
export function coastalIsletsRegisteredWord(id,registeredWords){
 if(!COASTAL_ISLETS_WORDS[id])return registeredWords?.[id]||null;
 const expected=coastalIsletsTeachingDefinition(id),actual=registeredWords?.[id];
 return actual&&Object.entries(expected).every(([k,v])=>actual[k]===v)?actual:null;
}
export function coastalIsletsMomentAllowed(root,moment,{demo=false}={}){
 const leaf=root.oasisJourney?.coastalIslets||freshCoastalIslets(),o=demo?root.demo?.opening:root.opening;
 const space=projectCoastalIsletsSpace(o?.map,leaf.work);
 return Boolean(space&&moment?.map===o.map&&coastalIsletsAvailable(root,demo)&&[...space.people,...space.objects].some(x=>x.id===moment.id));
}
