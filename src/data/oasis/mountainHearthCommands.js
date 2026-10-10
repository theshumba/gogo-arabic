import {wordModality} from '../opening/learning.js';
import {normalizeModelReply} from '../opening/modelReply.js';
import {freshMountainHearth,mountainHearthConversation,mountainHearthTurn,mountainHearthReadings,HEARTH_RETURNS,HEARTH_MEALS,HEARTH_ORDERS,MOUNTAIN_HEARTH_LINES,MOUNTAIN_HEARTH_DEMO_SKIPS} from './mountainHearth.js';
import {MOUNTAIN_HEARTH_SPACES as spaces} from './mountainHearthPlaces.js';
import {MOUNTAIN_HEARTH_ACTORS as actors,HEARTH_DYNAMIC_IDS,hearthBlocked} from './mountainHearthWork.js';
import {mountainHearthAvailable,canonicalMountainHearthWorkCommand} from './mountainHearthWorkCommands.js';
export function mountainHearthPeople(map,s){return [...(spaces[map]?.people||[]).filter(p=>!HEARTH_DYNAMIC_IDS.includes(p.id)),...Object.entries(s.work.actors).filter(([,a])=>a.map===map).map(([role,a])=>({id:actors[role].person,...a}))];}
export function mountainHearthCanWrite(o,s,demo=false){const t=mountainHearthTurn(s),c=mountainHearthConversation(s);return Boolean(t?.familiarWrite&&(demo||o.profile!=='beginner'&&t.choices.every(id=>s.practised.includes(id))&&c.words.every(id=>o.words?.[id]?.modalities?.read?.taughtAt)));}
export const writtenMountainHearthReply=(s,text)=>mountainHearthTurn(s)?.choices.find(id=>normalizeModelReply(MOUNTAIN_HEARTH_LINES[id]?.ar)===normalizeModelReply(text))||null;
export function canonicalMountainHearthCommand(state,e,demo=false,physical={}){
 const o=demo?state.demo?.opening:state.opening,s=state.oasisJourney?.mountainHearth||freshMountainHearth();
 if(!e||!o?.position||!mountainHearthAvailable(state,demo)||state.time?.isPaused||physical.halted)return null;
 if(e.type==='skip')return demo&&MOUNTAIN_HEARTH_DEMO_SKIPS.includes(e.id)&&(e.variant===undefined||HEARTH_MEALS.includes(e.variant))&&(e.order===undefined||HEARTH_ORDERS.includes(e.order))?{type:e.type,id:e.id,variant:s.variant||e.variant||'breakfast',order:s.order||e.order||'cook-first'}:null;
 if(['worker-step','worker-warp','worker-arrived','worker-work'].includes(e.type))return canonicalMountainHearthWorkCommand(state,e,demo,physical);
 // Conversation completion alone owns request, work-start and report consequences.
 if(['record-requests','revise-plan','confirm-plan','start-job','confirm-meal','report-meal'].includes(e.type))return null;
 const map=spaces[o.map],people=mountainHearthPeople(o.map,s);
 if(!map||hearthBlocked(o.map,o.position.x,o.position.y)||people.some(p=>p.x===o.position.x&&p.y===o.position.y)||physical.entityTargets?.some(p=>p.map===o.map&&p.x===o.position.x&&p.y===o.position.y))return null;
 const near=t=>{const b=t?.on?map.objects.find(p=>p.id===t.on):t;if(!b)return false;const p=o.position;return Math.max(b.x-p.x,0,p.x-b.x-(b.w||1)+1)+Math.max(b.y-p.y,0,p.y-b.y-(b.h||1)+1)<=1;};
 const person=id=>people.some(p=>p.id===id&&near(p)),object=id=>map.objects.some(p=>p.id===id&&near(p));
 const taught=ids=>demo||ids.every(id=>o.words?.[id]?.taughtAt&&o.words[id].modalities?.[wordModality(o,id)]?.taughtAt);
 if(e.type==='start')return s.phase==='idle'&&person('hearthnaylaorganiser')&&HEARTH_MEALS.includes(e.variant)&&HEARTH_ORDERS.includes(e.order)?{type:e.type,variant:e.variant,order:e.order}:null;
 if(e.type==='meet'){
  const id=s.phase.startsWith('find-')?s.phase.slice(5):null,c=id?mountainHearthConversation({...s,phase:id+'-talk'}):null;
  return c&&o.map===c.map&&e.person===c.person&&person(c.person)?{type:e.type,person:c.person,map:o.map}:null;
 }
 const reading=mountainHearthReadings().find(r=>r.id===e.id);
 if(['reading-model','reading'].includes(e.type)){
  if(!s.reported||!reading||o.map!==reading.map||!object(reading.object)||!taught(reading.words))return null;
  return e.type==='reading-model'?reading.models.includes(e.line)?{type:e.type,id:reading.id,line:e.line,map:o.map}:null:reading.models.includes(e.selected)?{type:e.type,id:reading.id,selected:e.selected,map:o.map}:null;
 }
 const c=mountainHearthConversation(s),t=mountainHearthTurn(s);
 if(['hear','help','model','replay','answer'].includes(e.type)){
  if(!c||!t||e.id!==c.id||e.turn!==s.turn||e.revision!==s.revision||o.map!==c.map||!person(c.person)||!taught(c.words))return null;
  const context={map:o.map,person:c.person,id:c.id,turn:s.turn,revision:s.revision};
  if(e.type==='answer'){
   if(!['selected','written'].includes(e.mode)||e.mode==='written'&&(!mountainHearthCanWrite(o,s,demo)||typeof e.text!=='string'||e.text.length>600))return null;
   const selected=e.mode==='written'?writtenMountainHearthReply(s,e.text):e.selected;return t.choices.includes(selected)?{type:e.type,...context,selected,mode:e.mode,token:e.token,at:e.at}:null;
  }
  if(e.type==='model'&&!t.choices.includes(e.line)||e.type==='replay'&&e.line!==t.repeat)return null;
  return {type:e.type,...context,...(['model','replay'].includes(e.type)?{line:e.line}:{})};
 }
 if(e.type==='return')return s.reported&&Object.hasOwn(HEARTH_RETURNS,e.id)&&person(HEARTH_RETURNS[e.id])?{type:e.type,id:e.id,map:o.map}:null;
 if(e.type==='rest')return s.phase!=='idle'&&map.objects.some(p=>p.activity==='hearth-rest'&&near(p))?{type:e.type,map:o.map}:null;
 if(e.type==='discover')return s.reported&&o.map==='hearthterrace'&&object('hearth-terrace-remembered-card')&&taught(['diyafa','waqt'])?{type:e.type,map:o.map}:null;
 if(e.type==='personal')return s.reported&&['meal-memory','rest-memory'].includes(e.id)&&person('hearthlubnaneighbour')&&taught(['amal','raha'])?{type:e.type,id:e.id,map:o.map}:null;
 return null;
}
