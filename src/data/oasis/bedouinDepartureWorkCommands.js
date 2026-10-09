import {BEDOUIN_DEPARTURE_SPACES as spaces,BEDOUIN_DEPARTURE_LOADS as loads,BEDOUIN_DEPARTURE_COMPANION as companion} from './bedouinDeparturePlaces.js';
import {departureAt,departureSame,departureTerrainBlocked,departureWorkerEvent,departureWorkerGoal,bedouinDepartureWorkerActive} from './bedouinDepartureWork.js';
const opening=(state,demo)=>demo?state.demo?.opening:state.opening;
export const bedouinDepartureAvailable=(state,demo=false)=>Boolean(demo||state.opening?.facts?.campStarsPassed&&state.oasisJourney?.campaign?.pages?.includes('farmland')&&state.oasisJourney?.campStars?.reported&&state.oasisJourney.campStars.work?.reported);
export function bedouinDepartureReserved(state,s,physical,p,except=null,demo=false){
 const o=opening(state,demo);
 return departureAt({map:o?.map,...o?.position},p)||departureAt(physical.player,p)||departureAt(physical.playerTarget,p)||spaces[p.map]?.people.some(n=>n.id!==companion.person&&n.x===p.x&&n.y===p.y)||except!==companion.person&&departureAt(s.companion,p)||physical.entityTargets?.some(q=>q.id!==except&&departureAt(q,p));
}
export function canonicalBedouinDepartureWorkCommand(state,e,demo=false,physical={}){
 const story=state.oasisJourney?.campDeparture,s=story?.work,o=opening(state,demo);
 if(!e||!s||!o?.position||!bedouinDepartureAvailable(state,demo)||state.time?.isPaused||physical.halted)return null;
 const near=p=>Boolean(o.map===p.map&&!departureTerrainBlocked(o.map,o.position.x,o.position.y)&&!departureAt({map:o.map,...o.position},s.companion)&&!spaces[o.map]?.people.some(n=>n.id!==companion.person&&n.x===o.position.x&&n.y===o.position.y)&&!physical.entityTargets?.some(q=>departureAt(q,{map:o.map,...o.position}))&&Math.max(p.x-o.position.x,0,o.position.x-p.x-(p.w||1)+1)+Math.max(p.y-o.position.y,0,o.position.y-p.y-(p.h||1)+1)<=1);
 if(e.type==='start-packing')return s.phase==='idle'&&story.agreed===true&&story.companionBriefed===true&&['blue','green'].includes(story.order)&&near(s.companion)?{type:e.type,order:story.order}:null;
 if(e.type==='companion-step'){const p=departureWorkerEvent(s,e);return p&&!bedouinDepartureReserved(state,s,physical,p,companion.person,demo)?{type:e.type,...p}:null;}
 if(e.type==='companion-arrived')return bedouinDepartureWorkerActive(s)&&departureSame(s.companion,departureWorkerGoal(s))?{type:e.type}:null;
 if(['take-bundle','load-bundle'].includes(e.type)){
  const key=s.order,b=loads[key],taking=e.type==='take-bundle',site=taking?b?.source:b?.destination;
  return s.phase==='working'&&e.load===key&&s.loads[key]===(taking?'source':'player')&&site&&near({...site,w:2})?{type:e.type,load:key}:null;
 }
 if(e.type==='inspect-loading'){
  const p=spaces.packingroute.objects.find(p=>p.id==='departure-load-manifest-table');
  return s.phase==='await-inspection'&&near({map:'packingroute',...p})?{type:e.type}:null;
 }
 if(e.type==='report-loading')return s.phase==='await-report'&&story.loadingReported===true&&near(s.companion)?{type:e.type}:null;
 return null;
}
