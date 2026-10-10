import {IS_DEMO} from '../../services/playMode.js';
import {canonicalFezPlayerCommand} from './fezPlayerCommands.js';
import {fezDemoMoment} from './fezDemo.js';
// Unregistered future thunk bridge. It dispatches nothing without a current native snapshot.
export const fezCommand=(event,readPhysical)=>(dispatch,getState)=>{const root=getState(),before=root.oasisJourney?.fez,physical=typeof readPhysical==='function'?readPhysical():null,canonical=canonicalFezPlayerCommand(root,event,IS_DEMO,physical);if(!canonical)return false;dispatch({type:'oasisJourney/fezEvent',payload:canonical});return getState().oasisJourney?.fez?.revision!==before?.revision;};
export const resetDemoFez=()=>dispatch=>{if(!IS_DEMO)return false;dispatch({type:'oasisJourney/resetDemoFez'});return true;};
export const setDemoFezMoment=payload=>dispatch=>{if(!IS_DEMO)return false;try{fezDemoMoment(payload?.id,payload?.variant);}catch{return false;}dispatch({type:'oasisJourney/setDemoFezMoment',payload});return true;};
