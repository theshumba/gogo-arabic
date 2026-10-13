import {IS_DEMO} from '../../services/playMode.js';
import {postStoryCommand} from './postStoryCompletePreviewRuntime.js';
export const granadaCommand=(event,readPhysical)=>postStoryCommand('granada',event,readPhysical);
export const resetDemoGranada=()=>dispatch=>{if(!IS_DEMO)return false;dispatch({type:'postStory/demo-reset',payload:{key:'granada'}});return true;};
export const setDemoGranadaMoment=payload=>dispatch=>{if(!IS_DEMO)return false;dispatch({type:'postStory/demo-chapter',payload:{key:'granada',chapter:payload?.id,variant:payload?.variant}});return true;};
