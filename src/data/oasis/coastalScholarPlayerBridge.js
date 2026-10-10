import {coastalScholarRootResult} from './coastalScholarSave.js';
import {canonicalCoastalScholarTrial} from './coastalScholarCommands.js';
export {coastalVoyagePhysicalSnapshot as coastalScholarPhysicalSnapshot} from './coastalVoyagePlayerBridge.js';
export const COASTAL_SCHOLAR_REPLACE='coastalScholar/replaceValidatedAccount';
export function coastalScholarCommandAction(event,physical,{demo=false,replaceAccount}={}){return(dispatch,getState)=>{if(typeof replaceAccount!=='function')return false;const next=coastalScholarRootResult(getState(),event,{demo,physical});if(!next)return false;dispatch(replaceAccount({leaf:next.oasisJourney.coastalScholar,...(!demo?{campaign:next.oasisJourney.campaign}:{})},{demo}));return true;};}
export function coastalScholarTrialAction(payload,physical,{demo=false,startTrial}={}){return(dispatch,getState)=>{if(typeof startTrial!=='function')return false;const p=canonicalCoastalScholarTrial(getState(),payload,{demo,physical});if(!p)return false;dispatch(startTrial(p));return true;};}
// Every successful model callback must come from the exact bound player's resolved end promise.
export function coastalScholarEndedCommand(play,event,commit){if(typeof play!=='function'||typeof commit!=='function')return Promise.reject(Error('Exact scholar voice and command interfaces are required.'));return Promise.resolve(play(event.line)).then(()=>commit(event));}

export function coastalScholarMomentTarget(moment,spaces){const space=spaces?.[moment?.map],support=space?.objects.find(o=>o.id===moment.id),id=support?.coastalScholarMomentId;if(!id)return moment;const target=space.objects.find(o=>o.id===id&&o.on===support.id);return target?{...moment,...target,map:moment.map}:null;}
