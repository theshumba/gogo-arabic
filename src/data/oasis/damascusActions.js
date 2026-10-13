import {IS_DEMO} from '../../services/playMode.js';
import {postStoryCommand} from './postStoryCompletePreviewRuntime.js';
export const damascusCommand=(event,readPhysical)=>postStoryCommand('damascus',event,readPhysical);
export const resetDemoDamascus=()=>dispatch=>{if(!IS_DEMO)return false;dispatch({type:'postStory/demo-reset',payload:{key:'damascus'}});return true;};
export const setDemoDamascusMoment=payload=>dispatch=>{if(!IS_DEMO)return false;dispatch({type:'postStory/demo-chapter',payload:{key:'damascus',chapter:payload?.id,variant:payload?.variant}});return true;};
