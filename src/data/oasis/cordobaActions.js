import {IS_DEMO} from '../../services/playMode.js';
import {canonicalCordobaPlayerCommand} from './cordobaPlayerCommands.js';
import {cordobaDemoMoment} from './cordobaDemo.js';
// Unregistered future thunk bridge. It dispatches nothing without a current native snapshot.
export const cordobaCommand=(event,readPhysical)=>(dispatch,getState)=>{const root=getState(),before=root.oasisJourney?.cordoba,physical=typeof readPhysical==='function'?readPhysical():null,canonical=canonicalCordobaPlayerCommand(root,event,IS_DEMO,physical);if(!canonical)return false;dispatch({type:'oasisJourney/cordobaEvent',payload:canonical});return getState().oasisJourney?.cordoba?.revision!==before?.revision;};
export const resetDemoCordoba=()=>dispatch=>{if(!IS_DEMO)return false;dispatch({type:'oasisJourney/resetDemoCordoba'});return true;};
export const setDemoCordobaMoment=payload=>dispatch=>{if(!IS_DEMO)return false;try{cordobaDemoMoment(payload?.id,payload?.variant);}catch{return false;}dispatch({type:'oasisJourney/setDemoCordobaMoment',payload});return true;};
