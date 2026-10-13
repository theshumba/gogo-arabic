import {IS_DEMO} from '../../services/playMode.js';
import {postStoryCommand} from './postStoryCompletePreviewRuntime.js';
export const merchantsIslandCommand=(event,readPhysical)=>postStoryCommand('merchantsIsland',event,readPhysical);
export const resetDemoMerchantsIsland=()=>dispatch=>{if(!IS_DEMO)return false;dispatch({type:'postStory/demo-reset',payload:{key:'merchantsIsland'}});return true;};
export const setDemoMerchantsIslandMoment=payload=>dispatch=>{if(!IS_DEMO)return false;dispatch({type:'postStory/demo-chapter',payload:{key:'merchantsIsland',chapter:payload?.id,variant:payload?.variant}});return true;};
