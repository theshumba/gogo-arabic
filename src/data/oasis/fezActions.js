import {IS_DEMO} from '../../services/playMode.js';
import {postStoryCommand} from './postStoryCompletePreviewRuntime.js';
export const fezCommand=(event,readPhysical)=>postStoryCommand('fez',event,readPhysical);
export const resetDemoFez=()=>dispatch=>{if(!IS_DEMO)return false;dispatch({type:'postStory/demo-reset',payload:{key:'fez'}});return true;};
export const setDemoFezMoment=payload=>dispatch=>{if(!IS_DEMO)return false;dispatch({type:'postStory/demo-chapter',payload:{key:'fez',chapter:payload?.id,variant:payload?.variant}});return true;};
