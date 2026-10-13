import {IS_DEMO} from '../../services/playMode.js';
import {postStoryCommand} from './postStoryCompletePreviewRuntime.js';
export const fortressOfMemoryCommand=(event,readPhysical)=>postStoryCommand('fortressOfMemory',event,readPhysical);
export const resetDemoFortressOfMemory=()=>dispatch=>{if(!IS_DEMO)return false;dispatch({type:'postStory/demo-reset',payload:{key:'fortressOfMemory'}});return true;};
export const setDemoFortressOfMemoryMoment=payload=>dispatch=>{if(!IS_DEMO)return false;dispatch({type:'postStory/demo-chapter',payload:{key:'fortressOfMemory',chapter:payload?.id,variant:payload?.variant}});return true;};
