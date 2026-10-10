import {IS_DEMO} from '../../services/playMode.js';
import {canonicalTimbuktuPlayerCommand} from './timbuktuPlayerCommands.js';
import {timbuktuDemoMoment} from './timbuktuDemo.js';
// Unregistered future thunk bridge. It dispatches nothing without a current native snapshot.
export const timbuktuCommand=(event,readPhysical)=>(dispatch,getState)=>{const root=getState(),before=root.oasisJourney?.timbuktu,physical=typeof readPhysical==='function'?readPhysical():null,canonical=canonicalTimbuktuPlayerCommand(root,event,IS_DEMO,physical);if(!canonical)return false;dispatch({type:'oasisJourney/timbuktuEvent',payload:canonical});return getState().oasisJourney?.timbuktu?.revision!==before?.revision;};
export const resetDemoTimbuktu=()=>dispatch=>{if(!IS_DEMO)return false;dispatch({type:'oasisJourney/resetDemoTimbuktu'});return true;};
export const setDemoTimbuktuMoment=payload=>dispatch=>{if(!IS_DEMO)return false;try{timbuktuDemoMoment(payload?.id,payload?.variant);}catch{return false;}dispatch({type:'oasisJourney/setDemoTimbuktuMoment',payload});return true;};
