import {IS_DEMO} from '../../services/playMode.js';
import {postStoryCommand} from './postStoryCompletePreviewRuntime.js';
export const forestOfTalesCommand=(event,readPhysical)=>postStoryCommand('forestOfTales',event,readPhysical);
export const resetDemoForestOfTales=()=>dispatch=>{if(!IS_DEMO)return false;dispatch({type:'postStory/demo-reset',payload:{key:'forestOfTales'}});return true;};
export const setDemoForestOfTalesMoment=payload=>dispatch=>{if(!IS_DEMO)return false;dispatch({type:'postStory/demo-chapter',payload:{key:'forestOfTales',chapter:payload?.id,variant:payload?.variant}});return true;};
