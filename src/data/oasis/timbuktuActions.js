import {IS_DEMO} from '../../services/playMode.js';
import {postStoryCommand} from './postStoryCompletePreviewRuntime.js';
export const timbuktuCommand=(event,readPhysical)=>postStoryCommand('timbuktu',event,readPhysical);
export const resetDemoTimbuktu=()=>dispatch=>{if(!IS_DEMO)return false;dispatch({type:'postStory/demo-reset',payload:{key:'timbuktu'}});return true;};
export const setDemoTimbuktuMoment=payload=>dispatch=>{if(!IS_DEMO)return false;dispatch({type:'postStory/demo-chapter',payload:{key:'timbuktu',chapter:payload?.id,variant:payload?.variant}});return true;};
