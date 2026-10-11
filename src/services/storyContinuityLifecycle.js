import {storyContinuitySuspendAll} from './storyContinuityAudio.js';
import {LOAD_SAVE} from '../store/loadSave.js';
// Additive middleware, never a reducer side effect or a replacement for other learning guards.
export const storyContinuityLifecycle=()=>next=>action=>{const type=action?.type||'';if(type===LOAD_SAVE||type==='persist/REHYDRATE'||type==='storyContinuity/demo-reset'||type.startsWith('demo/')||type==='opening/setOpeningProfile'||type==='opening/setOpeningPosition'||type==='time/pauseTime'||type==='time/togglePause')storyContinuitySuspendAll();return next(action);};
