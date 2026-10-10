import {IS_DEMO} from '../../services/playMode.js';
import {canonicalDesertOfSilencePlayerCommand} from './desertOfSilencePlayerCommands.js';
import {desertOfSilenceDemoMoment} from './desertOfSilenceDemo.js';
// Unregistered future thunk bridge. It dispatches nothing without a current native snapshot.
export const desertOfSilenceCommand=(event,readPhysical)=>(dispatch,getState)=>{const root=getState(),before=root.oasisJourney?.desertOfSilence,physical=typeof readPhysical==='function'?readPhysical():null,canonical=canonicalDesertOfSilencePlayerCommand(root,event,IS_DEMO,physical);if(!canonical)return false;dispatch({type:'oasisJourney/desertOfSilenceEvent',payload:canonical});return getState().oasisJourney?.desertOfSilence?.revision!==before?.revision;};
export const resetDemoDesertOfSilence=()=>dispatch=>{if(!IS_DEMO)return false;dispatch({type:'oasisJourney/resetDemoDesertOfSilence'});return true;};
export const setDemoDesertOfSilenceMoment=payload=>dispatch=>{if(!IS_DEMO)return false;try{desertOfSilenceDemoMoment(payload?.id,payload?.variant);}catch{return false;}dispatch({type:'oasisJourney/setDemoDesertOfSilenceMoment',payload});return true;};
