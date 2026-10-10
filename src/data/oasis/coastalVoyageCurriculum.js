import {COASTAL_VOYAGE_WORDS} from './coastalVoyageWords.js';
import {WORDS} from '../opening/learning.js';
import {COASTAL_TRAVEL_WORDS} from './coastalTravelWords.js';
import {COASTAL_ISLETS_WORDS} from './coastalIsletsWords.js';
import {COASTAL_DELIVERIES_WORDS} from './coastalDeliveriesWords.js';
export {COASTAL_VOYAGE_WORDS};
export const COASTAL_VOYAGE_EARLIER_WORDS={...WORDS,...COASTAL_TRAVEL_WORDS,...COASTAL_ISLETS_WORDS,...COASTAL_DELIVERIES_WORDS};
export const COASTAL_VOYAGE_REUSES=['khutta','taghyir','wijha','sijill','tasheeh','qabl','baad','dhakira','talimat','ittijah','wathiqa','hibr','waraqa','nuskha','haml','istilam','tarikh','khata','adad','iada'];
export const COASTAL_VOYAGE_DISTRICT={words:Object.keys(COASTAL_VOYAGE_WORDS).filter(id=>!['qil','anjar','mallah'].includes(id)),strong:.97};
export const COASTAL_VOYAGE_STUDIES={
 coastalVoyageQuay:{words:['safar','qudum','marsa','anjar','qil','mallah','rukub','rakib','khutta'],purpose:'Distinguish a moored boat and future boarding arrangement from the actual checked land journey.'},
 coastalVoyageRoute:{words:['murur','majaz','tadarruj','mutataliya','haml','ittijah','talimat'],purpose:'Carry one itinerary strip along a clear passage and remember the actual order of two checked stops.'},
 coastalVoyageCouncil:{words:['usbu','shahr','mada','ibta','muhla','iqrar','tarikh','taghyir','tasheeh'],purpose:'Retain the earlier plan beside the observed stop order and next boarding arrangement. A small fictional day change does not rewrite visited places.'},
 coastalVoyageCabin:{words:['rais','rakib','rukub','tasdiq','sijill','wathiqa'],purpose:'Ask the captain what has actually been checked and keep the future embarkation distinct from a voyage already made.'},
 coastalVoyageOffice:{words:['rukhsa','iqrar','tasdiq','ibta','muhla','hibr','waraqa','nuskha'],purpose:'Stamp the actual office passage, confirm the observed route order and ask about the future arrangement without granting real-world travel permission.'},
 coastalVoyageRoad:{words:['ghuduw','maal','qudum','safar','mada','qabl','baad','dhakira','iada'],purpose:'Report actual arrival on the palace road, the two checked stops and the changed morning arrangement.'},
};
export const COASTAL_VOYAGE_BUDGET={regional:140,arrival:24,boatyard:24,travel:24,islets:23,deliveries:22,voyage:23,selected:140,remaining:0,status:'Exactly six sourced banks; Travel retains Records and Deliveries its unused stable identity.'};
