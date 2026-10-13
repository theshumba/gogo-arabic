import {IS_DEMO} from '../../services/playMode.js';
import {postStoryCommand} from './postStoryCompletePreviewRuntime.js';
export const mountainOfWordsCommand=(event,readPhysical)=>postStoryCommand('mountainOfWords',event,readPhysical);
export const resetDemoMountainOfWords=()=>dispatch=>{if(!IS_DEMO)return false;dispatch({type:'postStory/demo-reset',payload:{key:'mountainOfWords'}});return true;};
export const setDemoMountainOfWordsMoment=payload=>dispatch=>{if(!IS_DEMO)return false;dispatch({type:'postStory/demo-chapter',payload:{key:'mountainOfWords',chapter:payload?.id,variant:payload?.variant}});return true;};
