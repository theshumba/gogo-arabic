import {COASTAL_ARRIVAL_WORDS} from './coastalArrivalWords.js';
export {COASTAL_ARRIVAL_WORDS};
// 24 new definitions. Reuses are counted separately and never consume new-definition allocation.
export const COASTAL_ARRIVAL_REUSES=['sunduq','sijill','tasheeh','rihla','musafir','qabl','baad','sabahTime','masa','wusul','humula','habl','tawqi','khatm','unwan','tard','ams','taslim','ahmil','haml'];
export const COASTAL_ARRIVAL_DISTRICT={words:['mina','rasif','safina','bahhar','shihna','makhzan','haqiba','bawwaba','hammal','taqim','sunduq','sijill','tasheeh','rihla','musafir','qabl','baad','sabahTime','masa','wusul'],strong:.97};
export const COASTAL_ARRIVAL_STUDIES={
 harbourarrival:{words:['mina','bawwaba','musafir','wusul','rihla'],purpose:'Ask about arrival before choosing what help to offer.'},
 arrivalquay:{words:['rasif','safina','bahhar','shihna','sunduq','taqim','hammal'],purpose:'Distinguish a ship’s arrival from the two actual unloaded crates.'},
 quaywarehouse:{words:['makhzan','sunduq','shihna','humula','tard'],purpose:'Carry only one actual crate and record its real delivery.'},
 receiptroom:{words:['sijill','tasheeh','qabl','baad','unwan','tawqi','khatm'],purpose:'Keep the old manifest beside its correction, without changing the first delivery.'},
 sailorrest:{words:['haqiba','tadhkira','jawaz','tashira','abbara','musafir'],purpose:'Distinguish personal travel belongings from delivered cargo. No real document advice.'},
 harbourlookout:{words:['sahil','shati','jazira','mawj','madd','manara','busula','qarib','mirsat','shiraa','habl','sabahTime','masa'],purpose:'Compare coast, island, vessel and direction examples while recounting what happened.'},
};
export const COASTAL_ARRIVAL_REGIONAL_ALLOCATION=[{id:'arrival_quay',newDefinitions:24},{id:'shipwrights',newDefinitions:24},{id:'travel_office',newDefinitions:24},{id:'coast_routes',newDefinitions:23},{id:'harbour_exchange',newDefinitions:23},{id:'departure_account',newDefinitions:22}];
export const COASTAL_ARRIVAL_REGIONAL_BUDGET_STATUS='140 proposed new definitions across six districts; only Arrival’s 24 forms selected from actual evidence. Other district names and allocations are source planning, not authored or accepted districts.';
