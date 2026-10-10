// Private actual native reducer graph candidate, no shared store registration.
import {configureStore} from '@reduxjs/toolkit';
import nativeDemo from '../../store/slices/demoSlice.js';
import nativeOpening from '../../../.local/palacePlayerIntegration/candidate/openingSlice.js';
import {PALACE_PLAYER_DISTRICTS,PALACE_PLAYER_MODULES,PALACE_PLAYER_TRIALS} from './palacePlayerIntegrationRegistry.js';
import {PALACE_SCHOLAR_PREVIOUS_PAGES} from './palaceScholarCurriculum.js';
import {palaceScholarCommandResult,palaceScholarDemoResetCopies} from './palaceScholarSave.js';
import {palaceEndingCommandResult,palaceEndingDemoResetCopies} from './palaceEndingSave.js';
import {palaceScholarReadiness,palaceScholarPrerequisites} from './palaceScholarReadiness.js';
import {canonicalPalaceScholarTrial} from './palaceScholarCommands.js';
import {palaceScholarNearby} from './palaceScholarPhysical.js';
import {palaceEndingContract} from './palaceEnding.js';
import {palaceEndingPrerequisites} from './palaceEndingCommands.js';
import {validatePalaceEndingCampaign} from './palaceEndingCampaign.js';
import {nativeSpaceBlocked} from './nativePlaceTools.js';
import {freshOasisJourney,validateOasisJourney} from './journey.js';
const keys=Object.keys(PALACE_PLAYER_DISTRICTS),perfect=(o,id)=>o?.trialHistory?.some(t=>t.district===id&&t.status==='passed'&&t.missed?.length===0&&typeof t.id==='string'&&t.id&&Number.isFinite(t.completedAt));
export function palacePlayerPrerequisite(root,key,{demo=false}={}){
 if(demo)return true;
 if(key==='palaceScholar')return palaceScholarPrerequisites(root);
 if(key==='palaceEnding')return palaceEndingPrerequisites(root);
 const i=keys.indexOf(key);if(i<0)return false;
 const pages=root.oasisJourney?.campaign?.pages;
 if(!Array.isArray(pages)||new Set(pages).size!==pages.length||!PALACE_SCHOLAR_PREVIOUS_PAGES.every(p=>pages.includes(p)))return false;
 if(i===0)return root.opening?.facts?.coastalMasterPassed===true&&perfect(root.opening,'coastalMaster');
 const prior=PALACE_PLAYER_DISTRICTS[keys[i-1]];
 return root.opening?.facts?.[prior.trial.fact]===true&&perfect(root.opening,prior.trial.id)&&prior.storyReady(root.oasisJourney?.[prior.key]);
}
export function palacePlayerValidateJourney(value,{demo=false}={}){
 if(!value||typeof value!=='object'||Array.isArray(value))throw Error('Invalid journey');
 const leaves=Object.fromEntries(Object.values(PALACE_PLAYER_MODULES).map(d=>[d.key,d.validate(value[d.key],{demo})]));
 const campaign=validatePalaceEndingCampaign(value.campaign,{demo,scholar:leaves.palaceScholar,ending:leaves.palaceEnding});
 // Validate the real legacy schema on its six supported pages, retaining every other extension.
 const legacy={...value,campaign:{met:campaign.met.filter(p=>!['coastal_port','royal_palace'].includes(p)),pages:campaign.pages.filter(p=>!['coastal_port','royal_palace'].includes(p)),arrivals:campaign.arrivals}};
 const old=validateOasisJourney(legacy,{demo});return {...value,...old,...leaves,campaign};
}
function actual(root,p,demo){const o=demo?root.demo?.opening:root.opening;return Boolean(o&&p?.player&&Object.hasOwn(p,'playerTarget')&&Array.isArray(p.entityTargets)&&p.player.map===o.map&&p.player.x===o.position?.x&&p.player.y===o.position?.y&&!p.playerTarget&&!p.halted);}
export function palacePlayerActorReady(root,d,p,{demo=false}={}){
 if(!actual(root,p,demo))return false;const o=demo?root.demo.opening:root.opening,s=root.oasisJourney[d.key],space=d.projectSpace?.(o.map,s.work)||d.spaces[o.map];
 const actor=Object.values(d.spaces).flatMap(m=>m.people).find(a=>a.id===d.trial?.title?.split('’')[0]);
 // Final reported guide actor is the unique person with the district trial label's first name.
 const name=d.trial?.title?.split('’')[0],id=d.cast.find(([,n])=>n===name)?.[0],a=space?.people.find(a=>a.id===id);
 return Boolean(a&&!nativeSpaceBlocked(space,o.position.x,o.position.y)&&!space.people.some(a=>a.x===o.position.x&&a.y===o.position.y)&&Math.abs(a.x-o.position.x)+Math.abs(a.y-o.position.y)===1&&!p.entityTargets.some(t=>t.map===o.map&&(t.id===a.id||t.person===a.id||t.entityId===a.id||t.x===a.x&&t.y===a.y||t.x===o.position.x&&t.y===o.position.y)));
}
export function palacePlayerReduce(root,action,{demo=false}={}){
 const payload=action.payload||{},key=payload.scope,d=PALACE_PLAYER_MODULES[key],o=demo?root.demo?.opening:root.opening;
 if(action.type==='palacePlayerIntegration/restore'&&payload.mode!==(demo?'demo':'normal'))return root;
 if(action.type==='palacePlayerIntegration/restore')return {...root,...payload.state,oasisJourney:palacePlayerValidateJourney(payload.state.oasisJourney,{demo})};
 if(action.type==='palacePlayerIntegration/refresh-story'){if(demo||!PALACE_PLAYER_DISTRICTS[key]||!palacePlayerPrerequisite(root,key)||!d.storyReady(root.oasisJourney[key]))return root;return {...root,opening:{...o,facts:{...o.facts,[key+'Ready']:true}}};}
 if(action.type==='palacePlayerIntegration/command'){
  if(!d||!actual(root,payload.physical,demo)||!palacePlayerPrerequisite(root,key,{demo}))return root;
  const currentOpening=demo?root.demo.opening:root.opening,space=d.projectSpace?.(currentOpening.map,root.oasisJourney[key]?.work)||d.spaces[currentOpening.map],nearActors=space?.people.filter(a=>Math.abs(a.x-currentOpening.position.x)+Math.abs(a.y-currentOpening.position.y)===1)||[];
  if(payload.physical.entityTargets.some(t=>t.map===currentOpening.map&&nearActors.some(a=>t.id===a.id||t.person===a.id||t.entityId===a.id)))return root;
  const c=PALACE_PLAYER_DISTRICTS[key]?.conversation(root.oasisJourney[key]);
  if(c&&payload.physical.entityTargets.some(t=>t.map===c.map&&(t.id===c.person||t.person===c.person||t.entityId===c.person)))return root;
  const next=key==='palaceScholar'?palaceScholarCommandResult(root,payload.event,{demo,physical:payload.physical}):key==='palaceEnding'?palaceEndingCommandResult(root,payload.event,{demo,physical:payload.physical}):d.result(root,payload.event,{demo,physical:payload.physical});
  if(!next)return root;const journey=key==='palaceScholar'||key==='palaceEnding'?next:{...root.oasisJourney,[key]:next};
  const state={...root,oasisJourney:palacePlayerValidateJourney(journey,{demo})};
  if(!demo&&PALACE_PLAYER_DISTRICTS[key]&&d.storyReady(next)){state.opening={...o,facts:{...o.facts,[key+'Ready']:true}};}return state;
 }
 if(action.type==='opening/startOpeningTrial'&&PALACE_PLAYER_TRIALS[payload.district]){
  const td=Object.values(PALACE_PLAYER_DISTRICTS).find(d=>d.trial.id===payload.district);
  if(td){if(demo||!palacePlayerPrerequisite(root,td.key)||!td.readiness(root,payload.at).ready||!palacePlayerActorReady(root,td,payload.physical))return root;}
  else if(payload.district==='palaceMaster'&&!canonicalPalaceScholarTrial(root,payload,demo,payload.physical))return root;
 }
 if(action.type==='palacePlayerIntegration/demo-chapter'){
  if(!demo||!d)return root;const leaf=d.demoMoment(payload.chapter,payload.variant);if(!leaf)return root;
  let campaign={...root.oasisJourney.campaign};if(key==='palaceScholar'){campaign={...campaign,met:campaign.met.filter(x=>x!=='royal_palace'),pages:campaign.pages.filter(x=>x!=='royal_palace')};delete campaign.ending;if(leaf.met)campaign.met.push('royal_palace');if(leaf.pageReceipt)campaign.pages.push('royal_palace');}
  const journey={...root.oasisJourney,[key]:leaf,campaign};if(key==='palaceEnding'){const ending=palaceEndingContract(leaf,{demo:true});delete campaign.ending;if(ending)campaign.ending=ending;}
  return {...root,oasisJourney:journey};
 }
 if(action.type==='palacePlayerIntegration/demo-reset'){
  if(!demo||!d)return root;const copies=key==='palaceScholar'?palaceScholarDemoResetCopies(root.oasisJourney,o,{demo:true}):key==='palaceEnding'?{journey:palaceEndingDemoResetCopies(root.oasisJourney,{demo:true}),opening:o}:d.reset(root.oasisJourney,o,{demo:true});
  return {...root,oasisJourney:palacePlayerValidateJourney(copies.journey,{demo:true}),demo:{...root.demo,opening:copies.opening}};
 }
 // Normal native learning/trial actions reduce only the independent normal opening.
 if(demo&&action.type.startsWith('opening/'))return root;
 if(demo&&action.type==='demo/setDemoOpeningFact'&&Object.values(PALACE_PLAYER_TRIALS).some(d=>d.fact===action.payload))return {...root,demo:{...root.demo,opening:{...root.demo.opening,facts:{...root.demo.opening.facts,[action.payload]:true}}}};
 if(demo&&action.type.startsWith('demo/'))return {...root,demo:nativeDemo(root.demo,action)};
 return {...root,opening:nativeOpening(root.opening,action)};
}
export function palacePlayerCreateStore(initial,{demo=false}={}){
 const state={demo:nativeDemo(undefined,{type:'@@palace-private-init'}),...initial,oasisJourney:palacePlayerValidateJourney({...freshOasisJourney(),...initial.oasisJourney},{demo})};
 return configureStore({preloadedState:state,reducer:(s=state,a)=>palacePlayerReduce(s,a,{demo}),middleware:g=>g({serializableCheck:false,immutableCheck:false})});
}
export const palacePlayerCommand=(scope,event,physical)=>({type:'palacePlayerIntegration/command',payload:{scope,event,physical}});
