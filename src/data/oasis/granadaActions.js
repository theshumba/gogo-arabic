import {IS_DEMO} from '../../services/playMode.js';
import {canonicalGranadaPlayerCommand} from './granadaPlayerCommands.js';
import {granadaDemoMoment} from './granadaDemo.js';
// Unregistered future thunk bridge. It dispatches nothing without a current native snapshot.
export const granadaCommand=(event,readPhysical)=>(dispatch,getState)=>{const root=getState(),before=root.oasisJourney?.granada,physical=typeof readPhysical==='function'?readPhysical():null,canonical=canonicalGranadaPlayerCommand(root,event,IS_DEMO,physical);if(!canonical)return false;dispatch({type:'oasisJourney/granadaEvent',payload:canonical});return getState().oasisJourney?.granada?.revision!==before?.revision;};
export const resetDemoGranada=()=>dispatch=>{if(!IS_DEMO)return false;dispatch({type:'oasisJourney/resetDemoGranada'});return true;};
export const setDemoGranadaMoment=payload=>dispatch=>{if(!IS_DEMO)return false;try{granadaDemoMoment(payload?.id,payload?.variant);}catch{return false;}dispatch({type:'oasisJourney/setDemoGranadaMoment',payload});return true;};
