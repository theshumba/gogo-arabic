import {fezAvailable,validateFez} from './fez.js';
import {FEZ_SPACES,FEZ_IDS,FEZ_ART} from './fezPlaces.js';
import {nativeSpaceBlocked} from './nativePlaceTools.js';
// A destination’s optional stock does not expand campaign or scholar requirements.
export function fezEntryPlan(root,demo=false){if(!fezAvailable(root,demo))return {ready:false,reason:'genuine-eight-page-ending-required'};try{validateFez(root?.oasisJourney?.fez,{demo:demo===true});}catch{return {ready:false,reason:'invalid-owned-save'};}return {ready:true,destination:'fez',arrival:{map:'fezcourt',position:{x:23,y:22,dir:'up'}},sourceOnly:true,playerAccepted:false};}
export function fezSafePose(map,position,physical){const s=FEZ_SPACES[map];return Boolean(s&&position&&!nativeSpaceBlocked(s,position.x,position.y)&&!s.people.some(p=>p.x===position.x&&p.y===position.y)&&Array.isArray(physical?.entityTargets)&&!physical.entityTargets.some(p=>p.map===map&&p.x===position.x&&p.y===position.y)&&Array.isArray(physical?.people)&&!physical.people.some(p=>p.map===map&&p.x===position.x&&p.y===position.y));}
export const fezRegistrationRequirements=()=>({destination:'fez',ids:FEZ_IDS,assets:Object.keys(FEZ_ART),sharedApplied:false,normalPredecessorSatisfied:false,productionMediaMaterialised:false,playerJourneys:0,nativeLanguageAccepted:false,humanAccepted:false});
