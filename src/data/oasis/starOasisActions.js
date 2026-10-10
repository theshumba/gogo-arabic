import {IS_DEMO} from '../../services/playMode.js';
import {canonicalStarOasisPlayerCommand} from './starOasisPlayerCommands.js';
import {starOasisDemoMoment} from './starOasisDemo.js';
// Unregistered future thunk bridge. It dispatches nothing without a current native snapshot.
export const starOasisCommand=(event,readPhysical)=>(dispatch,getState)=>{const root=getState(),before=root.oasisJourney?.starOasis,physical=typeof readPhysical==='function'?readPhysical():null,canonical=canonicalStarOasisPlayerCommand(root,event,IS_DEMO,physical);if(!canonical)return false;dispatch({type:'oasisJourney/starOasisEvent',payload:canonical});return getState().oasisJourney?.starOasis?.revision!==before?.revision;};
export const resetDemoStarOasis=()=>dispatch=>{if(!IS_DEMO)return false;dispatch({type:'oasisJourney/resetDemoStarOasis'});return true;};
export const setDemoStarOasisMoment=payload=>dispatch=>{if(!IS_DEMO)return false;try{starOasisDemoMoment(payload?.id,payload?.variant);}catch{return false;}dispatch({type:'oasisJourney/setDemoStarOasisMoment',payload});return true;};
