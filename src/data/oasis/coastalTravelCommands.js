import {wordModality} from '../opening/learning.js';
import {normalizeModelReply} from '../opening/modelReply.js';
import {nativeSpaceBlocked} from './nativePlaceTools.js';
import {coastalBoatyardAvailable} from './coastalBoatyardCommands.js';
import {coastalBoatyardStoryReady} from './coastalBoatyardReadiness.js';
import {freshCoastalTravel,coastalTravelConversation,coastalTravelTurn,coastalTravelReadings,coastalTravelLine,coastalTravelMeeting,coastalTravelWorkTarget,COASTAL_TRAVEL_RETURNS,COASTAL_TRAVEL_DEMO_SKIPS} from './coastalTravel.js';
import {COASTAL_TRAVEL_VARIANTS,COASTAL_TRAVEL_WORK_STEPS} from './coastalTravelWork.js';
import {projectCoastalTravelSpace} from './coastalTravelProjection.js';
export const coastalTravelAvailable=(state,demo=false)=>Boolean(demo||coastalBoatyardAvailable(state)&&state.opening?.facts?.coastalBoatyardPassed&&state.opening?.trialHistory?.some(t=>t.district==='coastalBoatyard'&&t.status==='passed')&&coastalBoatyardStoryReady(state.oasisJourney?.coastalBoatyard));
export function coastalTravelCanWrite(o,s,demo=false){const c=coastalTravelConversation(s),t=coastalTravelTurn(s);return Boolean(t?.familiarWrite&&(demo||o?.profile!=='beginner'&&t.choices.every(id=>s.practised.includes(id))&&c.words.every(id=>o.words?.[id]?.modalities?.read?.taughtAt)));}
export const writtenCoastalTravelReply=(s,text)=>typeof text==='string'?coastalTravelTurn(s)?.choices.find(id=>normalizeModelReply(coastalTravelLine(id)?.ar)===normalizeModelReply(text))||null:null;
export function canonicalCoastalTravelCommand(state,e,demo=false,physical={}){
 const o=demo?state.demo?.opening:state.opening,s=state.oasisJourney?.coastalTravel||freshCoastalTravel();if(!e||!o?.position||!coastalTravelAvailable(state,demo))return null;
 const map=projectCoastalTravelSpace(o.map,s.work);
 if(!map||nativeSpaceBlocked(map,o.position.x,o.position.y)||map.people.some(p=>p.x===o.position.x&&p.y===o.position.y)||physical.playerTarget&&physical.playerTarget.map===o.map&&(physical.playerTarget.x!==o.position.x||physical.playerTarget.y!==o.position.y)||physical.entityTargets?.some(p=>p.map===o.map&&p.x===o.position.x&&p.y===o.position.y))return null;
 const near=t=>{const b=t?.on?map.objects.find(x=>x.id===t.on):t;if(!b)return false;const p=o.position;return Math.max(b.x-p.x,0,p.x-b.x-(b.w||1)+1)+Math.max(b.y-p.y,0,p.y-b.y-(b.h||1)+1)<=1;},person=id=>map.people.some(p=>p.id===id&&near(p)),object=id=>map.objects.some(p=>p.id===id&&near(p));
 const taught=ids=>demo||ids.every(id=>o.words?.[id]?.taughtAt&&o.words[id].modalities?.[wordModality(o,id)]?.taughtAt);
 if(e.type==='start')return s.phase==='idle'&&person('coastalTravelNawal')&&COASTAL_TRAVEL_VARIANTS.includes(e.variant)?{type:e.type,variant:e.variant,map:o.map,person:'coastalTravelNawal'}:null;
 const meet=coastalTravelMeeting(s);if(e.type==='meet')return meet&&e.person===meet[1]&&o.map===meet[2]&&person(e.person)?{type:e.type,person:e.person,map:o.map}:null;
 const c=coastalTravelConversation(s),t=coastalTravelTurn(s),target=coastalTravelWorkTarget(s);
 if(e.type==='skip'){
  const same=(!s.variant||!e.variant||s.variant===e.variant)&&(e.variant===undefined||COASTAL_TRAVEL_VARIANTS.includes(e.variant)),located=c?person(c.person):target?o.map===target.map&&object(target.object):s.phase==='reported'&&(person('coastalTravelBashir')||coastalTravelReadings(s).some(r=>o.map===r.map&&object(r.object)));
  return demo&&same&&located&&COASTAL_TRAVEL_DEMO_SKIPS.includes(e.id)?{type:e.type,id:e.id,variant:s.variant||e.variant||'court-first'}:null;
 }
 if(e.type==='work'){
  const n=s.work.tasks.length;if(!target||e.id!==COASTAL_TRAVEL_WORK_STEPS[n]||e.revision!==s.revision||e.workRevision!==n||o.map!==target.map||!object(target.object)||!taught(target.words)||!['original-work','first-turn-work','first-stop-work','correction-work','revised-turn-work','final-stop-work'].includes(s.phase)||!Object.entries(target.payload).every(([k,v])=>e[k]===v))return null;
  return {type:e.type,id:e.id,revision:s.revision,workRevision:n,map:o.map,...target.payload};
 }
 if(['hear','help','model','replay','answer'].includes(e.type)){
  if(!c||!t||e.id!==c.id||e.turn!==s.turn||e.revision!==s.revision||o.map!==c.map||!person(c.person)||!taught(c.words))return null;
  const context={id:c.id,turn:s.turn,revision:s.revision,map:o.map,person:c.person};
  if(e.type==='answer'){if(!['selected','written'].includes(e.mode)||e.mode==='written'&&(!coastalTravelCanWrite(o,s,demo)||typeof e.text!=='string'||e.text.length>600))return null;const selected=e.mode==='written'?writtenCoastalTravelReply(s,e.text):e.selected;return t.choices.includes(selected)?{type:e.type,...context,selected,mode:e.mode,token:e.token,at:e.at}:null;}
  if(e.type==='model'&&!t.choices.includes(e.line)||e.type==='replay'&&e.line!==t.repeat)return null;return {type:e.type,...context,...(['model','replay'].includes(e.type)?{line:e.line}:{})};
 }
 const r=coastalTravelReadings(s).find(x=>x.id===e.id);if(['reading-model','reading'].includes(e.type)){if(s.phase!=='reported'||!r||o.map!==r.map||!object(r.object)||!taught(r.words))return null;const line=e.type==='reading-model'?e.line:e.selected;return r.models.includes(line)?{type:e.type,id:r.id,map:o.map,...(e.type==='reading-model'?{line}:{selected:line})}:null;}
 if(e.type==='return')return s.phase==='reported'&&person(COASTAL_TRAVEL_RETURNS[e.id])?{type:e.type,id:e.id,map:o.map}:null;
 if(e.type==='rest')return map.objects.some(x=>x.activity==='coastal-travel-rest'&&near(x))?{type:e.type,map:o.map}:null;
 if(e.type==='discover')return s.phase==='reported'&&object('coastalTravel-comparison-card')&&taught(['dalil','kharita','iqtirah'])?{type:e.type,map:o.map}:null;
 if(e.type==='personal')return s.phase==='reported'&&person('coastalTravelBashir')&&['ask-again','recount-route'].includes(e.id)&&taught(['istifsar','tasalsul'])?{type:e.type,id:e.id,map:o.map}:null;return null;
}
