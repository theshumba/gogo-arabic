import {IS_DEMO} from '../../services/playMode.js';
import {postStoryCommand} from './postStoryCompletePreviewRuntime.js';
export const desertOfSilenceCommand=(event,readPhysical)=>postStoryCommand('desertOfSilence',event,readPhysical);
export const resetDemoDesertOfSilence=()=>dispatch=>{if(!IS_DEMO)return false;dispatch({type:'postStory/demo-reset',payload:{key:'desertOfSilence'}});return true;};
export const setDemoDesertOfSilenceMoment=payload=>dispatch=>{if(!IS_DEMO)return false;dispatch({type:'postStory/demo-chapter',payload:{key:'desertOfSilence',chapter:payload?.id,variant:payload?.variant}});return true;};
