import {IS_DEMO} from '../../services/playMode.js';
import {postStoryCommand} from './postStoryCompletePreviewRuntime.js';
export const cordobaCommand=(event,readPhysical)=>postStoryCommand('cordoba',event,readPhysical);
export const resetDemoCordoba=()=>dispatch=>{if(!IS_DEMO)return false;dispatch({type:'postStory/demo-reset',payload:{key:'cordoba'}});return true;};
export const setDemoCordobaMoment=payload=>dispatch=>{if(!IS_DEMO)return false;dispatch({type:'postStory/demo-chapter',payload:{key:'cordoba',chapter:payload?.id,variant:payload?.variant}});return true;};
