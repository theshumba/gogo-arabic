import {IS_DEMO} from '../../services/playMode.js';
import {canonicalFortressOfMemoryPlayerCommand} from './fortressOfMemoryPlayerCommands.js';
import {fortressOfMemoryDemoMoment} from './fortressOfMemoryDemo.js';
// Unregistered future thunk bridge. It dispatches nothing without a current native snapshot.
export const fortressOfMemoryCommand=(event,readPhysical)=>(dispatch,getState)=>{const root=getState(),before=root.oasisJourney?.fortressOfMemory,physical=typeof readPhysical==='function'?readPhysical():null,canonical=canonicalFortressOfMemoryPlayerCommand(root,event,IS_DEMO,physical);if(!canonical)return false;dispatch({type:'oasisJourney/fortressOfMemoryEvent',payload:canonical});return getState().oasisJourney?.fortressOfMemory?.revision!==before?.revision;};
export const resetDemoFortressOfMemory=()=>dispatch=>{if(!IS_DEMO)return false;dispatch({type:'oasisJourney/resetDemoFortressOfMemory'});return true;};
export const setDemoFortressOfMemoryMoment=payload=>dispatch=>{if(!IS_DEMO)return false;try{fortressOfMemoryDemoMoment(payload?.id,payload?.variant);}catch{return false;}dispatch({type:'oasisJourney/setDemoFortressOfMemoryMoment',payload});return true;};
