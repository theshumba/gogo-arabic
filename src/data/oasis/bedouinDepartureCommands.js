import {wordModality} from '../opening/learning.js';
import {normalizeModelReply} from '../opening/modelReply.js';
import {nativeSpaceBlocked} from './nativePlaceTools.js';
import {BEDOUIN_DEPARTURE_DISTRICT} from './bedouinDepartureCurriculum.js';
import {freshBedouinDeparture,bedouinDepartureConversation,bedouinDepartureTurn,bedouinDepartureReadings,BEDOUIN_DEPARTURE_LINES,DEPARTURE_RETURNS,BEDOUIN_DEPARTURE_DEMO_SKIPS} from './bedouinDeparture.js';
import {projectBedouinDepartureSpace} from './bedouinDepartureProjection.js';
import {canonicalBedouinDepartureWorkCommand,bedouinDepartureAvailable} from './bedouinDepartureWorkCommands.js';
export function bedouinDepartureCanWrite(o,s,demo=false){const t=bedouinDepartureTurn(s);return Boolean(t?.familiarWrite&&(demo||o.profile!=='beginner'&&t.choices.every(id=>s.practised.includes(id))&&BEDOUIN_DEPARTURE_DISTRICT.words.every(id=>o.words?.[id]?.modalities?.read?.taughtAt)));}
export const writtenBedouinDepartureReply=(s,text)=>bedouinDepartureTurn(s)?.choices.find(id=>normalizeModelReply(BEDOUIN_DEPARTURE_LINES[id]?.ar)===normalizeModelReply(text))||null;
export function canonicalBedouinDepartureCommand(state,e,demo=false,physical={}){
 const o=demo?state.demo?.opening:state.opening,s=state.oasisJourney?.campDeparture||freshBedouinDeparture();
 if(!e||!o?.position||!bedouinDepartureAvailable(state,demo))return null;
 if(e.type==='skip'){
  const minute=state.time?.totalGameMinutes,order=s.order||e.order||'blue',lastLandmark=s.lastLandmark||e.lastLandmark||'valley';
  return demo&&Number.isSafeInteger(minute)&&minute>=0&&['blue','green'].includes(order)&&['hill','valley'].includes(lastLandmark)&&BEDOUIN_DEPARTURE_DEMO_SKIPS.includes(e.id)&&!s.attempts.length&&!s.practised.length?{type:'skip',id:e.id,minute,order,lastLandmark}:null;
 }
 if(e.type==='start-packing')return s.phase==='ready-packing'?canonicalBedouinDepartureWorkCommand(state,e,demo,physical):null;
 if(['companion-step','companion-arrived','take-bundle','load-bundle','inspect-loading'].includes(e.type))return s.phase==='packing'?canonicalBedouinDepartureWorkCommand(state,e,demo,physical):null;
 if(e.type==='report-loading')return null;
 const map=projectBedouinDepartureSpace(o.map,s.work);if(!map||nativeSpaceBlocked(map,o.position.x,o.position.y)||map.people.some(p=>p.x===o.position.x&&p.y===o.position.y))return null;
 const near=t=>{const b=t.on?map.objects.find(p=>p.id===t.on):t;if(!b)return false;const p=o.position;return Math.max(b.x-p.x,0,p.x-b.x-(b.w||1)+1)+Math.max(b.y-p.y,0,p.y-b.y-(b.h||1)+1)<=1;};
 const person=id=>map.people.some(p=>p.id===id&&near(p)),object=id=>map.objects.some(p=>p.id===id&&near(p));
 const taught=ids=>demo||ids.every(id=>o.words?.[id]?.taughtAt&&o.words[id].modalities?.[wordModality(o,id)]?.taughtAt);
 if(e.type==='start'){
  const last=state.oasisJourney?.campStars?.work?.observations?.at(-1),lastLandmark=demo?(['hill','valley'].includes(e.lastLandmark)?e.lastLandmark:last||'valley'):last;
  return s.phase==='idle'&&person('azizacoordinator')&&['blue','green'].includes(e.order)&&['hill','valley'].includes(lastLandmark)?{type:'start',order:e.order,lastLandmark,map:o.map,person:'azizacoordinator'}:null;
 }
 if(e.type==='meet'){
  const expected={'find-companion':'muradcompanion',packing:s.work.phase==='await-report'?'muradcompanion':null,'find-store':'tamimstorekeeper','find-planner':'nuhaplanner','find-council':'sufyanscholar','find-listener':'hafsatraveller'}[s.phase];
  return expected&&e.person===expected&&person(expected)?{type:'meet',person:expected,map:o.map}:null;
 }
 const c=bedouinDepartureConversation(s),t=bedouinDepartureTurn(s);
 if(['hear','help','model','replay','answer'].includes(e.type)){
  if(!c||!t||e.id!==c.id||e.turn!==s.turn||e.revision!==s.revision||o.map!==c.map||!person(c.person)||!taught(BEDOUIN_DEPARTURE_DISTRICT.words))return null;
  const context={map:o.map,person:c.person,id:c.id,turn:s.turn,revision:s.revision};
  if(e.type==='answer'){
   if(!['selected','written'].includes(e.mode)||e.mode==='written'&&(!bedouinDepartureCanWrite(o,s,demo)||typeof e.text!=='string'||e.text.length>600))return null;
   const selected=e.mode==='written'?writtenBedouinDepartureReply(s,e.text):e.selected;
   return t.choices.includes(selected)?{type:'answer',...context,selected,mode:e.mode,token:e.token,at:e.at}:null;
  }
  if(e.type==='model'&&!t.choices.includes(e.line)||e.type==='replay'&&e.line!==t.repeat)return null;
  return {type:e.type,...context,...(['model','replay'].includes(e.type)?{line:e.line}:{})};
 }
 const reading=bedouinDepartureReadings(s).find(r=>r.id===e.id);
 if(['reading-model','reading'].includes(e.type)){
  if(!s.reported||!reading||o.map!==reading.map||!object(reading.object)||!taught(reading.words))return null;
  return e.type==='reading-model'?reading.models.includes(e.line)?{type:e.type,id:reading.id,line:e.line,map:o.map}:null:reading.models.includes(e.selected)?{type:e.type,id:reading.id,selected:e.selected,map:o.map}:null;
 }
 if(e.type==='return')return s.reported&&Object.hasOwn(DEPARTURE_RETURNS,e.id)&&person(DEPARTURE_RETURNS[e.id])?{type:e.type,id:e.id,map:o.map}:null;
 if(e.type==='rest')return map.objects.some(p=>p.activity==='camp-departure-rest'&&near(p))?{type:e.type,map:o.map}:null;
 if(e.type==='discover')return s.reported&&o.map==='maptent'&&object('departure-destination-picture')&&taught(['wijha','masafa'])?{type:e.type,map:o.map}:null;
 if(e.type==='personal')return s.reported&&['rest','companionship'].includes(e.id)&&person('sufyanscholar')&&taught(['rafiq','artah'])?{type:e.type,id:e.id,map:o.map}:null;
 return null;
}
