import {COASTAL_ARRIVAL_CAST} from '../data/oasis/coastalArrivalPlaces.js';
import { NATIVE_TRIALS, NATIVE_TRIAL_MOMENTS } from '../data/oasis/districtTrials.js';
import { OPENING_PLACEMENTS } from '../data/opening/placements.js';
import { NATIVE_WORDS } from '../data/oasis/roadCurriculum.js';
const arrivalTeacherMap=Object.entries(OPENING_PLACEMENTS.maps).find(([,m])=>m.people.some(p=>p.id===COASTAL_ARRIVAL_CAST.at(-1)[0]))?.[0];
const teacherMap=id=>NATIVE_TRIAL_MOMENTS[id]?.map||(id==='coastalArrival'?arrivalTeacherMap:null);
export const learnerStudyJourneys = Object.freeze(Object.fromEntries(Object.entries(NATIVE_TRIALS).map(([id,d])=>[id,Object.freeze({id,
  authoredID: OPENING_PLACEMENTS.maps[teacherMap(id)]?.districtId || id,
  name:d.label||d.title||id,passFact:d.fact,gate:d.gate,requires:d.requires||[],words:[...d.words],
  teacherMap:teacherMap(id),kind:/Master$/.test(id)?'scholar':'district'})])));
export function learnerStudyPassed(opening,id) {
  const d=learnerStudyJourneys[id];if(!d)return false;
  return !!opening?.facts?.[d.passFact] && (!d.gate||!!opening.facts[d.gate]) && d.requires.every(f=>opening.facts[f]) &&
    opening.trialHistory?.some(t=>t.district===id&&t.status==='passed'&&Array.isArray(t.missed)&&t.missed.length===0);
}
export function learnerStudyWord(id) { return Object.hasOwn(NATIVE_WORDS,id); }
export function learnerStudyMap(id) { return !!OPENING_PLACEMENTS.maps[id]; }
