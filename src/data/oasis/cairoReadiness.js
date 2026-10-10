import {cairoAvailable,validateCairo} from './cairo.js';
import {CAIRO_SPACES,CAIRO_IDS,CAIRO_ART} from './cairoPlaces.js';
import {nativeSpaceBlocked} from './nativePlaceTools.js';
// A destination’s optional stock does not expand campaign or scholar requirements.
export function cairoEntryPlan(root,demo=false){if(!cairoAvailable(root,demo))return {ready:false,reason:'genuine-eight-page-ending-required'};try{validateCairo(root?.oasisJourney?.cairo,{demo:demo===true});}catch{return {ready:false,reason:'invalid-owned-save'};}return {ready:true,destination:'cairo',arrival:{map:'cairocourt',position:{x:23,y:22,dir:'up'}},sourceOnly:true,playerAccepted:false};}
export function cairoSafePose(map,position,physical){const s=CAIRO_SPACES[map];return Boolean(s&&position&&!nativeSpaceBlocked(s,position.x,position.y)&&!s.people.some(p=>p.x===position.x&&p.y===position.y)&&Array.isArray(physical?.entityTargets)&&!physical.entityTargets.some(p=>p.map===map&&p.x===position.x&&p.y===position.y)&&Array.isArray(physical?.people)&&!physical.people.some(p=>p.map===map&&p.x===position.x&&p.y===position.y));}
export const cairoRegistrationRequirements=()=>({destination:'cairo',ids:CAIRO_IDS,assets:Object.keys(CAIRO_ART),sharedApplied:false,normalPredecessorSatisfied:false,productionMediaMaterialised:false,playerJourneys:0,nativeLanguageAccepted:false,humanAccepted:false});
