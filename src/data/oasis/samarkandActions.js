import {IS_DEMO} from '../../services/playMode.js';
import {postStoryCommand} from './postStoryCompletePreviewRuntime.js';
export const samarkandCommand=(event,readPhysical)=>postStoryCommand('samarkand',event,readPhysical);
export const resetDemoSamarkand=()=>dispatch=>{if(!IS_DEMO)return false;dispatch({type:'postStory/demo-reset',payload:{key:'samarkand'}});return true;};
export const setDemoSamarkandMoment=payload=>dispatch=>{if(!IS_DEMO)return false;dispatch({type:'postStory/demo-chapter',payload:{key:'samarkand',chapter:payload?.id,variant:payload?.variant}});return true;};
