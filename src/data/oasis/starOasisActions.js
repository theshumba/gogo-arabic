import {IS_DEMO} from '../../services/playMode.js';
import {postStoryCommand} from './postStoryCompletePreviewRuntime.js';
export const starOasisCommand=(event,readPhysical)=>postStoryCommand('starOasis',event,readPhysical);
export const resetDemoStarOasis=()=>dispatch=>{if(!IS_DEMO)return false;dispatch({type:'postStory/demo-reset',payload:{key:'starOasis'}});return true;};
export const setDemoStarOasisMoment=payload=>dispatch=>{if(!IS_DEMO)return false;dispatch({type:'postStory/demo-chapter',payload:{key:'starOasis',chapter:payload?.id,variant:payload?.variant}});return true;};
