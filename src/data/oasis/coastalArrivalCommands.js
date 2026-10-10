import {wordModality} from '../opening/learning.js';
import {normalizeModelReply} from '../opening/modelReply.js';
import {nativeSpaceBlocked} from './nativePlaceTools.js';
import {freshCoastalArrival,coastalArrivalConversation,coastalArrivalTurn,coastalArrivalReadings,COASTAL_ARRIVAL_RETURNS,COASTAL_ARRIVAL_DEMO_SKIPS,coastalArrivalLine} from './coastalArrival.js';
import {COASTAL_ARRIVAL_DESTINATIONS} from './coastalArrivalPlaces.js';
import {COASTAL_ARRIVAL_VARIANTS} from './coastalArrivalWork.js';
import {projectCoastalArrivalSpace} from './coastalArrivalProjection.js';
export const COASTAL_ARRIVAL_REQUIRED_PAGES=['oasis_village','ancient_library','desert_marketplace','farmland','bedouin_camp','mountain_village'];
// A sixth page is not assumed earned. Five pages, duplicate pages and a flag alone cannot open the Port.
export const coastalArrivalAvailable=(state,demo=false)=>Boolean(demo||state.opening?.facts?.mountainMasterPassed&&COASTAL_ARRIVAL_REQUIRED_PAGES.every(id=>state.oasisJourney?.campaign?.pages?.includes(id)));
export function coastalArrivalCanWrite(o,s,demo=false){const t=coastalArrivalTurn(s),c=coastalArrivalConversation(s);return Boolean(t?.familiarWrite&&(demo||o?.profile!=='beginner'&&t.choices.every(id=>s.practised.includes(id))&&c.words.every(id=>o.words?.[id]?.modalities?.read?.taughtAt)));}
export const writtenCoastalArrivalReply=(s,text)=>typeof text==='string'?coastalArrivalTurn(s)?.choices.find(id=>normalizeModelReply(coastalArrivalLine(id)?.ar)===normalizeModelReply(text))||null:null;
export function canonicalCoastalArrivalCommand(state,e,demo=false,physical={}){
 const o=demo?state.demo?.opening:state.opening,s=state.oasisJourney?.coastalArrival||freshCoastalArrival();
 if(!e||!o?.position||!coastalArrivalAvailable(state,demo))return null;
 if(e.type==='skip')return demo&&COASTAL_ARRIVAL_DEMO_SKIPS.includes(e.id)&&(e.variant===undefined||COASTAL_ARRIVAL_VARIANTS.includes(e.variant))&&(!s.variant||!e.variant||e.variant===s.variant)?{type:'skip',id:e.id,variant:s.variant||e.variant||'warehouse-first'}:null;
 if(state.time?.isPaused||physical.halted)return null;
 const map=projectCoastalArrivalSpace(o.map,s.work);
 if(!map||nativeSpaceBlocked(map,o.position.x,o.position.y)||map.people.some(p=>p.x===o.position.x&&p.y===o.position.y)||physical.playerTarget&&physical.playerTarget.map===o.map&&(physical.playerTarget.x!==o.position.x||physical.playerTarget.y!==o.position.y)||physical.entityTargets?.some(p=>p.map===o.map&&p.x===o.position.x&&p.y===o.position.y))return null;
 const near=t=>{const b=t?.on?map.objects.find(x=>x.id===t.on):t;if(!b)return false;const p=o.position;return Math.max(b.x-p.x,0,p.x-b.x-(b.w||1)+1)+Math.max(b.y-p.y,0,p.y-b.y-(b.h||1)+1)<=1;};
 const person=id=>map.people.some(p=>p.id===id&&near(p)),object=id=>map.objects.some(p=>p.id===id&&near(p));
 const taught=ids=>demo||ids.every(id=>o.words?.[id]?.taughtAt&&o.words[id].modalities?.[wordModality(o,id)]?.taughtAt);
 if(e.type==='start')return s.phase==='idle'&&person('quayhudacoordinator')&&COASTAL_ARRIVAL_VARIANTS.includes(e.variant)?{type:'start',variant:e.variant,map:o.map,person:'quayhudacoordinator'}:null;
 if(e.type==='meet'){const expected={'find-sailor':'quayadilsailor','find-keeper':'quaybasmakeeper','find-clerk':'quayfadilclerk','find-recipient':s.current==='court'?'quaysalwatraveller':'quaybasmakeeper','find-mentor':'quayaminmentor','find-coordinator':'quayhudacoordinator'}[s.phase];return expected&&e.person===expected&&person(expected)?{type:'meet',person:expected,map:o.map}:null;}
 if(e.type==='check-manifest')return s.phase==='check-manifest'&&object('quay-original-manifest-card')&&taught(['sunduq','sijill','makhzan','musafir'])&&e.count===2&&e.destination===s.original?{type:e.type,count:2,destination:s.original,map:o.map}:null;
 if(e.type==='take-crate'){
  const expected=s.phase==='first-work'?'one':s.phase==='second-work'?'two':null;
  return expected&&e.id===expected&&!s.work.held&&object('quay-crate-'+expected)&&taught(['sunduq','shihna','ahmil'])?{type:e.type,id:expected,map:o.map}:null;
 }
 if(e.type==='deliver-crate'){
  const expected=s.phase==='first-work'?s.original:s.phase==='second-work'?s.current:null,to=COASTAL_ARRIVAL_DESTINATIONS[expected];
  return to&&s.work.held===e.id&&e.destination===expected&&o.map===to.map&&object(to.object)&&taught(['sunduq','taslim','makhzan','musafir'])?{type:e.type,id:s.work.held,destination:expected,map:o.map}:null;
 }
 const c=coastalArrivalConversation(s),t=coastalArrivalTurn(s);
 if(['hear','help','model','replay','answer'].includes(e.type)){
  if(!c||!t||e.id!==c.id||e.turn!==s.turn||e.revision!==s.revision||o.map!==c.map||!person(c.person)||!taught(c.words))return null;
  const context={id:c.id,turn:s.turn,revision:s.revision,map:o.map,person:c.person};
  if(e.type==='answer'){
   if(!['selected','written'].includes(e.mode)||e.mode==='written'&&(!coastalArrivalCanWrite(o,s,demo)||typeof e.text!=='string'||e.text.length>600))return null;
   const selected=e.mode==='written'?writtenCoastalArrivalReply(s,e.text):e.selected;
   return t.choices.includes(selected)?{type:e.type,...context,selected,mode:e.mode,token:e.token,at:e.at}:null;
  }
  if(e.type==='model'&&!t.choices.includes(e.line)||e.type==='replay'&&e.line!==t.repeat)return null;
  return {type:e.type,...context,...(['model','replay'].includes(e.type)?{line:e.line}:{})};
 }
 const r=coastalArrivalReadings(s).find(x=>x.id===e.id);
 if(['reading-model','reading'].includes(e.type)){
  if(s.phase!=='reported'||!r||o.map!==r.map||!object(r.object)||!taught(r.words))return null;
  const line=e.type==='reading-model'?e.line:e.selected;return r.models.includes(line)?{type:e.type,id:r.id,map:o.map,...(e.type==='reading-model'?{line}:{selected:line})}:null;
 }
 if(e.type==='return')return s.phase==='reported'&&person(COASTAL_ARRIVAL_RETURNS[e.id])?{type:e.type,id:e.id,map:o.map}:null;
 if(e.type==='rest')return map.objects.some(x=>x.activity==='coastal-arrival-rest'&&near(x))?{type:e.type,map:o.map}:null;
 if(e.type==='discover')return s.phase==='reported'&&object('quay-lookout-coast-card')&&taught(['sahil','jazira'])?{type:e.type,map:o.map}:null;
 if(e.type==='personal')return s.phase==='reported'&&person('quayaminmentor')&&['listen','recount'].includes(e.id)&&taught(['rihla','sijill'])?{type:e.type,id:e.id,map:o.map}:null;
 return null;
}
