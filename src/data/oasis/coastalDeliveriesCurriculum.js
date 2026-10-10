import {COASTAL_DELIVERIES_WORDS} from './coastalDeliveriesWords.js';
import {WORDS} from '../opening/learning.js';
import {COASTAL_TRAVEL_WORDS} from './coastalTravelWords.js';
import {COASTAL_ISLETS_WORDS} from './coastalIsletsWords.js';
export {COASTAL_DELIVERIES_WORDS};
export const COASTAL_DELIVERIES_EARLIER_WORDS={...WORDS,...COASTAL_TRAVEL_WORDS,...COASTAL_ISLETS_WORDS};
export const COASTAL_DELIVERIES_REUSES=['khutta','taghyir','wijha','sijill','tasheeh','qabl','baad','dhakira','talimat','ittijah','uqda','wathiqa','hibr','waraqa','nuskha','haml','hammal','istilam','sabil','khata'];
export const COASTAL_DELIVERIES_DISTRICT={words:Object.keys(COASTAL_DELIVERIES_WORDS).filter(id=>!['rafia','tawsila'].includes(id)),strong:.97};
export const COASTAL_DELIVERIES_STUDIES={
 coastalDeliveriesQuay:{words:['tawsil','tawsila','rafia','kamiyya','adad','istilam','hammal'],purpose:'Distinguish one actual delivery from a promise, a quantity from the count and the stationary crane from packet work.'},
 coastalDeliveriesLane:{words:['hajiz','aaiq','inzilaq','infisal','wasla','sabil','ittijah','haml'],purpose:'Explain the rail and relay obstacle without mistaking a changed packet route for a voyage.'},
 coastalDeliveriesStore:{words:['rizma','lifafa','taghlif','rabta','ribat','muhtawa','waraqa','nuskha','wathiqa'],purpose:'Prepare exactly one packet, keeping its document contents distinct from its wrapper and binding.'},
 coastalDeliveriesOffice:{words:['mulsaq','iada','taawid','adad','kamiyya','khutta','taghyir','wijha','sijill','tasheeh'],purpose:'Keep the original dispatch beside the correction and repeat the changed recipient clearly.'},
 coastalDeliveriesShed:{words:['tamazzuq','ibtilal','jafaf','infisal','ribat','rabta','taawid','uqda'],purpose:'Inspect the loosened cord or wet torn wrapper, replace only the failed material and retain the removed piece.'},
 coastalDeliveriesHome:{words:['muhtawa','rizma','tawsil','iada','mulsaq','dhakira','talimat','qabl','baad'],purpose:'Recount what happened on the way and where the one corrected packet actually ended.'},
};
export const COASTAL_DELIVERIES_BUDGET={regional:140,arrival:24,boatyard:24,travel:24,islets:23,deliveries:22,selected:117,remaining:23,future:[23],status:'Travel preserves the Records identity. Deliveries occupies the unused fifth allocation; Voyage retains the final 23 introductions.'};
