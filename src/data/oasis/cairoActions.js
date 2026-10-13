import {IS_DEMO} from '../../services/playMode.js';
import {postStoryCommand} from './postStoryCompletePreviewRuntime.js';
export const cairoCommand=(event,readPhysical)=>postStoryCommand('cairo',event,readPhysical);
export const resetDemoCairo=()=>dispatch=>{if(!IS_DEMO)return false;dispatch({type:'postStory/demo-reset',payload:{key:'cairo'}});return true;};
export const setDemoCairoMoment=payload=>dispatch=>{if(!IS_DEMO)return false;dispatch({type:'postStory/demo-chapter',payload:{key:'cairo',chapter:payload?.id,variant:payload?.variant}});return true;};
