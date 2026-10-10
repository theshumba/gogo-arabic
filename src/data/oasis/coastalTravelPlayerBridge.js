// Unregistered parent interfaces. No shared action import or direct store mutation.
import {freshCoastalTravel,coastalTravelConversation,COASTAL_TRAVEL_RETURNS} from './coastalTravel.js';
import {coastalTravelCommandResult} from './coastalTravelSave.js';
import {coastalTravelAvailable,canonicalCoastalTravelCommand} from './coastalTravelCommands.js';
import {coastalTravelReadiness,COASTAL_TRAVEL_TRIAL} from './coastalTravelReadiness.js';
import {coastalTravelAudioBinding} from './coastalTravelAudio.js';
import {coastalTravelTeachingDefinition} from './coastalTravelTeaching.js';
import {COASTAL_TRAVEL_WORDS} from './coastalTravelWords.js';
import {projectCoastalTravelSpace} from './coastalTravelProjection.js';

export const COASTAL_TRAVEL_REPLACE_LEAF='coastalTravel/replaceValidatedLeaf';
export function coastalTravelCommandAction(event,physical,{demo=false,replaceLeaf}={}){
 return(dispatch,getState)=>{
  if(typeof replaceLeaf!=='function'||!physical?.player||!Object.hasOwn(physical,'playerTarget')||!Array.isArray(physical.entityTargets))return false;
  const current=getState(),o=demo?current.demo?.opening:current.opening;
  if(physical.player.map!==o?.map||physical.player.x!==o.position?.x||physical.player.y!==o.position?.y)return false;
  const c=coastalTravelConversation(current.oasisJourney?.coastalTravel||freshCoastalTravel());
  const actor=c?.person||(event.type==='start'?'coastalTravelNawal':event.type==='meet'?event.person:event.type==='return'?COASTAL_TRAVEL_RETURNS[event.id]:event.type==='personal'?'coastalTravelBashir':null);
  if(actor&&physical.entityTargets.some(t=>t.map===o.map&&(t.id===actor||t.person===actor)))return false;
  const leaf=coastalTravelCommandResult(current,event,{demo,physical});if(!leaf)return false;
  dispatch(replaceLeaf(leaf,{demo}));return true;
 };
}
export function coastalTravelTrialAction(payload,{startTrial,demo=false,physical}={}){
 return(dispatch,getState)=>{
  const state=getState();if(demo||typeof startTrial!=='function'||!coastalTravelReadiness(state).ready||state.opening?.trial?.status==='active')return false;
  if(!physical?.player||physical.player.map!==state.opening.map||physical.player.x!==state.opening.position?.x||physical.player.y!==state.opening.position?.y||physical.playerTarget||!Array.isArray(physical.entityTargets)||!canonicalCoastalTravelCommand(state,{type:'return',id:'mentor'},false,physical))return false;
  if(physical.entityTargets.some(t=>t.map===state.opening.map&&(t.id==='coastalTravelBashir'||t.person==='coastalTravelBashir')))return false;
  if(payload?.district!=='coastalTravel'||!Array.isArray(payload.words)||payload.words.length!==COASTAL_TRAVEL_TRIAL.words.length||new Set(payload.words).size!==payload.words.length||payload.words.some(id=>!COASTAL_TRAVEL_TRIAL.words.includes(id))||typeof payload.token!=='string'||!payload.token.length||!Number.isFinite(payload.at)||typeof payload.calm!=='boolean')return false;
  dispatch(startTrial({...payload,words:[...payload.words]}));return true;
 };
}
// Call inside the real scene callback, freshly, immediately before central command dispatch.
export function coastalTravelPhysicalSnapshot(scene,entityProviders=[]){
 const map=scene?.map,walker=scene?.walker;if(!map||!walker||!Array.isArray(entityProviders))return null;
 const p=walker.position,target=walker.motion?.to;
 if(!p||!Number.isFinite(p.x)||!Number.isFinite(p.y))return null;
 const entityTargets=[];
 for(const[id,w]of scene.workers?.walkers||[])if(w.motion?.to)entityTargets.push({id,map:map.id,...w.motion.to});
 for(const provider of entityProviders){if(typeof provider?.physical!=='function')return null;const live=provider.physical();if(!Array.isArray(live?.entityTargets))return null;entityTargets.push(...live.entityTargets);}
 return {map:map.id,player:{map:map.id,...p},playerTarget:target?{map:map.id,...target}:null,entityTargets:entityTargets.map(t=>({...t,map:t.map||map.id}))};
}
export function coastalTravelBoundAudio(audio,manifest){
 return {play(id){const b=coastalTravelAudioBinding(id,manifest);if(!b||typeof audio?.play!=='function')return Promise.reject(Error('The exact Travel voice binding is not available.'));return audio.play(b.audioId);},stop(){audio?.stop?.();}};
}
export function coastalTravelRegisteredWord(id,registeredWords){
 if(!COASTAL_TRAVEL_WORDS[id])return registeredWords?.[id]||null;
 const expected=coastalTravelTeachingDefinition(id),actual=registeredWords?.[id];
 return actual&&Object.entries(expected).every(([k,v])=>actual[k]===v)?actual:null;
}
export function coastalTravelMomentAllowed(root,moment,{demo=false}={}){
 const leaf=root.oasisJourney?.coastalTravel||freshCoastalTravel(),o=demo?root.demo?.opening:root.opening;
 const space=projectCoastalTravelSpace(o?.map,leaf.work);
 return Boolean(space&&moment?.map===o.map&&coastalTravelAvailable(root,demo)&&[...space.people,...space.objects].some(x=>x.id===moment.id));
}
