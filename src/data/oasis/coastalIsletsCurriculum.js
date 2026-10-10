import {COASTAL_ISLETS_WORDS} from './coastalIsletsWords.js';
import {COASTAL_TRAVEL_WORDS} from './coastalTravelWords.js';
import {WORDS} from '../opening/learning.js';
export {COASTAL_ISLETS_WORDS};
export const COASTAL_ISLETS_REUSES=['ittijah','ishara','irshad','sabil','tanaqqul','qabl','baad','sijill','tasheeh','kharita','tariq','iyab','dhahabGoing','wijha','khutta','mina','qarib','rubban','mawdi'];
export const COASTAL_ISLETS_EARLIER_WORDS={...WORDS,...COASTAL_TRAVEL_WORDS};
export const COASTAL_ISLETS_DISTRICT={words:Object.keys(COASTAL_ISLETS_WORDS).filter(id=>!['barrLand','inikas','khalij'].includes(id)),strong:.97};
export const COASTAL_ISLETS_STUDIES={
 coastalIsletsFerryStop:{words:['bidaya','nihaya','diffa','madiq','masabb','barrLand','iyab','dhahabGoing','mina'],purpose:'Distinguish the outward start, observed shore and actual return. A moored ferry is not a sailed voyage.'},
 coastalIsletsPath:{words:['maslak','inhidar','muhadhat','dawaran','khalij','ittijah','irshad','ishara','sabil','tariq'],purpose:'Name the two landmark approaches and remember how a return direction reverses the viewpoint.'},
 coastalIsletsWatch:{words:['maalam','hasaa','tajwif','nutu','hadba','uluw','mawdi'],purpose:'Inspect the notch in the stone landmark and trace its shape on its supported paper.'},
 coastalIsletsFisher:{words:['maalam','amud','uqda','muhadhat','diffa','inikas','mawdi'],purpose:'Inspect the net crossbar, poles and knot without confusing this landmark with the stone notch.'},
 coastalIsletsStore:{words:['talimat','dhakira','maalam','tajwif','amud','sijill','tasheeh','qabl','baad'],purpose:'Keep remembered instructions beside the drawn observed landmark, preserving their different sources.'},
 coastalIsletsCabin:{words:['dihliz','dhakira','talimat','dawaran','nihaya','tanaqqul','kharita','rubban','qarib'],purpose:'Report the route outward and back, distinguishing a direction remembered before departure from a return actually completed.'},
};
export const COASTAL_ISLETS_BUDGET={regional:140,arrival:24,boatyard:24,travel:24,islets:23,selected:95,remaining:45,future:[23,22],status:'Four exact isolated Coastal allocations selected; familiar canonical reuses consume no new definitions.'};
