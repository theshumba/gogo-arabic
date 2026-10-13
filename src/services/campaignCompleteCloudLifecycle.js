
import {cloudContinuityStopAll} from './cloudContinuityBoundary.js';
export const campaignCompleteCloudObserve=()=>next=>action=>{if(['save/load','persist/REHYDRATE','persist/PURGE','professionDepth/restore','professionDepth/reset','focusJourneys/reset','gardenOfHarmony/reset','continuingLife/reset'].includes(action.type))cloudContinuityStopAll();return next(action);};
