import {IS_DEMO} from '../../services/playMode.js';
import {postStoryCommand} from './postStoryCompletePreviewRuntime.js';
export const baghdadCommand=(event,readPhysical)=>postStoryCommand('baghdad',event,readPhysical);
export const resetDemoBaghdad=()=>dispatch=>{if(!IS_DEMO)return false;dispatch({type:'postStory/demo-reset',payload:{key:'baghdad'}});return true;};
export const setDemoBaghdadMoment=payload=>dispatch=>{if(!IS_DEMO)return false;dispatch({type:'postStory/demo-chapter',payload:{key:'baghdad',chapter:payload?.id,variant:payload?.variant}});return true;};
