import {wordModality} from '../opening/learning.js';
import {normalizeModelReply} from '../opening/modelReply.js';
import {nativeSpaceBlocked} from './nativePlaceTools.js';
import {coastalArrivalAvailable} from './coastalArrivalCommands.js';
import {coastalArrivalStoryReady} from './coastalArrivalReadiness.js';
import {freshCoastalBoatyard,coastalBoatyardConversation,coastalBoatyardTurn,coastalBoatyardReadings,coastalBoatyardLine,COASTAL_BOATYARD_RETURNS,COASTAL_BOATYARD_DEMO_SKIPS} from './coastalBoatyard.js';
import {COASTAL_BOATYARD_VARIANTS,COASTAL_BOATYARD_WORK_STEPS,coastalBoatyardPatchUnits} from './coastalBoatyardWork.js';
import {COASTAL_BOATYARD_WORK_TARGETS} from './coastalBoatyardPlaces.js';
import {projectCoastalBoatyardSpace} from './coastalBoatyardProjection.js';
export const coastalBoatyardAvailable=(state,demo=false)=>Boolean(demo||coastalArrivalAvailable(state)&&state.opening?.facts?.coastalArrivalPassed&&coastalArrivalStoryReady(state.oasisJourney?.coastalArrival));
export function coastalBoatyardCanWrite(o,s,demo=false){const c=coastalBoatyardConversation(s),t=coastalBoatyardTurn(s);return Boolean(t?.familiarWrite&&(demo||o?.profile!=='beginner'&&t.choices.every(id=>s.practised.includes(id))&&c.words.every(id=>o.words?.[id]?.modalities?.read?.taughtAt)));}
export const writtenCoastalBoatyardReply=(s,text)=>typeof text==='string'?coastalBoatyardTurn(s)?.choices.find(id=>normalizeModelReply(coastalBoatyardLine(id)?.ar)===normalizeModelReply(text))||null:null;
export function canonicalCoastalBoatyardCommand(state,e,demo=false,physical={}){
 const o=demo?state.demo?.opening:state.opening,s=state.oasisJourney?.coastalBoatyard||freshCoastalBoatyard();
 if(!e||!o?.position||!coastalBoatyardAvailable(state,demo))return null;
 if(e.type==='skip')return demo&&COASTAL_BOATYARD_DEMO_SKIPS.includes(e.id)&&(e.variant===undefined||COASTAL_BOATYARD_VARIANTS.includes(e.variant))&&(!s.variant||!e.variant||s.variant===e.variant)?{type:'skip',id:e.id,variant:s.variant||e.variant||'two-piece'}:null;
 const map=projectCoastalBoatyardSpace(o.map,s.work);
 if(!map||nativeSpaceBlocked(map,o.position.x,o.position.y)||map.people.some(p=>p.x===o.position.x&&p.y===o.position.y)||physical.playerTarget&&physical.playerTarget.map===o.map&&(physical.playerTarget.x!==o.position.x||physical.playerTarget.y!==o.position.y)||physical.entityTargets?.some(p=>p.map===o.map&&p.x===o.position.x&&p.y===o.position.y))return null;
 const near=t=>{const b=t?.on?map.objects.find(x=>x.id===t.on):t;if(!b)return false;const p=o.position;return Math.max(b.x-p.x,0,p.x-b.x-(b.w||1)+1)+Math.max(b.y-p.y,0,p.y-b.y-(b.h||1)+1)<=1;};
 const person=id=>map.people.some(p=>p.id===id&&near(p)),object=id=>map.objects.some(p=>p.id===id&&near(p));
 const taught=ids=>demo||ids.every(id=>o.words?.[id]?.taughtAt&&o.words[id].modalities?.[wordModality(o,id)]?.taughtAt);
 if(e.type==='start')return s.phase==='idle'&&person('coastalBoatyardSawsan')&&COASTAL_BOATYARD_VARIANTS.includes(e.variant)?{type:e.type,variant:e.variant,map:o.map,person:'coastalBoatyardSawsan'}:null;
 const meets={'find-carpenter':'coastalBoatyardBilal','find-inspector':'coastalBoatyardRuqayya','find-sailmaker':'coastalBoatyardDana','find-clerk':'coastalBoatyardYasir','find-final-inspector':'coastalBoatyardRuqayya','find-mentor':'coastalBoatyardMarwan','find-coordinator':'coastalBoatyardSawsan'};
 if(e.type==='meet')return meets[s.phase]===e.person&&person(e.person)?{type:e.type,person:e.person,map:o.map}:null;
 if(e.type==='work'){
  const n=s.work.tasks.length,id=COASTAL_BOATYARD_WORK_STEPS[n],target=COASTAL_BOATYARD_WORK_TARGETS[id],words=n<4?['lawh','watad','sham','qarib']:['qumash','khayt','shiraa','qiyas'];
  if(!target||e.id!==id||e.workRevision!==n||o.map!==target.map||!object(target.object)||!taught(words)||!['hull-work','sail-work','attach-sail'].includes(s.phase)||n===4&&e.amount!==coastalBoatyardPatchUnits(s.variant))return null;
  return {type:e.type,id,workRevision:n,map:o.map,...(n===4?{amount:e.amount}:{})};
 }
 const checks={
  'check-original':{phase:'check-original',map:'coastalBoatyardTimber',object:'coastalBoatyard-original-card',words:['sijill','qumash']},
  'hull-check':{phase:'inspect-hull',map:'coastalBoatyardSlip',object:'coastalBoatyard-hull-check-card',words:['qarib','lawh','watad','sham']},
  'measure-sail':{phase:'measure-sail',map:'coastalBoatyardLoft',object:'coastalBoatyard-measurement-card',words:['qiyas','qumash','shiraa']},
  'revise-account':{phase:'confirm-revised',map:'coastalBoatyardRecords',object:'coastalBoatyard-record-current-card',words:['sijill','tasheeh','qiyas']},
  'sail-check':{phase:'inspect-sail',map:'coastalBoatyardSlip',object:'coastalBoatyard-sail-check-card',words:['shiraa','qumash','qiyas']},
 };
 if(checks[e.type]){const q=checks[e.type];if(s.phase!==q.phase||o.map!==q.map||!object(q.object)||!taught(q.words)||e.revision!==s.revision)return null;
  if(e.type==='check-original'&&e.amount!==1||e.type==='measure-sail'&&e.amount!==coastalBoatyardPatchUnits(s.variant)||e.type==='sail-check'&&e.remnant!==3-coastalBoatyardPatchUnits(s.variant))return null;
  return {type:e.type,revision:s.revision,map:o.map,...(e.type==='check-original'||e.type==='measure-sail'?{amount:e.amount}:{}),...(e.type==='sail-check'?{remnant:e.remnant}:{})};
 }
 const c=coastalBoatyardConversation(s),t=coastalBoatyardTurn(s);
 if(['hear','help','model','replay','answer'].includes(e.type)){
  if(!c||!t||e.id!==c.id||e.turn!==s.turn||e.revision!==s.revision||o.map!==c.map||!person(c.person)||!taught(c.words))return null;
  const context={id:c.id,turn:s.turn,revision:s.revision,map:o.map,person:c.person};
  if(e.type==='answer'){
   if(!['selected','written'].includes(e.mode)||e.mode==='written'&&(!coastalBoatyardCanWrite(o,s,demo)||typeof e.text!=='string'||e.text.length>600))return null;
   const selected=e.mode==='written'?writtenCoastalBoatyardReply(s,e.text):e.selected;
   return t.choices.includes(selected)?{type:e.type,...context,selected,mode:e.mode,token:e.token,at:e.at}:null;
  }
  if(e.type==='model'&&!t.choices.includes(e.line)||e.type==='replay'&&e.line!==t.repeat)return null;
  return {type:e.type,...context,...(['model','replay'].includes(e.type)?{line:e.line}:{})};
 }
 const r=coastalBoatyardReadings(s).find(x=>x.id===e.id);
 if(['reading-model','reading'].includes(e.type)){
  if(s.phase!=='reported'||!r||o.map!==r.map||!object(r.object)||!taught(r.words))return null;
  const line=e.type==='reading-model'?e.line:e.selected;return r.models.includes(line)?{type:e.type,id:r.id,map:o.map,...(e.type==='reading-model'?{line}:{selected:line})}:null;
 }
 if(e.type==='return')return s.phase==='reported'&&person(COASTAL_BOATYARD_RETURNS[e.id])?{type:e.type,id:e.id,map:o.map}:null;
 if(e.type==='rest')return map.objects.some(x=>x.activity==='coastal-boatyard-rest'&&near(x))?{type:e.type,map:o.map}:null;
 if(e.type==='discover')return s.phase==='reported'&&object('coastalBoatyard-launch-samples-card')&&taught(['qitran','dihan','tilaa'])?{type:e.type,map:o.map}:null;
 if(e.type==='personal')return s.phase==='reported'&&person('coastalBoatyardMarwan')&&['careful-check','repair-account'].includes(e.id)&&taught(['siyana','sijill'])?{type:e.type,id:e.id,map:o.map}:null;
 return null;
}
