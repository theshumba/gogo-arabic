import {IS_DEMO} from '../../services/playMode.js';
import {canonicalMerchantsIslandPlayerCommand} from './merchantsIslandPlayerCommands.js';
import {merchantsIslandDemoMoment} from './merchantsIslandDemo.js';
// Unregistered future thunk bridge. It dispatches nothing without a current native snapshot.
export const merchantsIslandCommand=(event,readPhysical)=>(dispatch,getState)=>{const root=getState(),before=root.oasisJourney?.merchantsIsland,physical=typeof readPhysical==='function'?readPhysical():null,canonical=canonicalMerchantsIslandPlayerCommand(root,event,IS_DEMO,physical);if(!canonical)return false;dispatch({type:'oasisJourney/merchantsIslandEvent',payload:canonical});return getState().oasisJourney?.merchantsIsland?.revision!==before?.revision;};
export const resetDemoMerchantsIsland=()=>dispatch=>{if(!IS_DEMO)return false;dispatch({type:'oasisJourney/resetDemoMerchantsIsland'});return true;};
export const setDemoMerchantsIslandMoment=payload=>dispatch=>{if(!IS_DEMO)return false;try{merchantsIslandDemoMoment(payload?.id,payload?.variant);}catch{return false;}dispatch({type:'oasisJourney/setDemoMerchantsIslandMoment',payload});return true;};
