import {wordModality} from '../opening/learning.js';
import {normalizeModelReply} from '../opening/modelReply.js';
import {freshMountainHealer,mountainHealerConversation,mountainHealerTurn,mountainHealerReadings,HEALER_RETURNS,MOUNTAIN_HEALER_LINES,HEALER_ORDERS,MOUNTAIN_HEALER_DEMO_SKIPS} from './mountainHealer.js';
import {MOUNTAIN_HEALER_SPACES as spaces,MOUNTAIN_HEALER_ACTORS as actors} from './mountainHealerPlaces.js';
import {HEALER_DYNAMIC_IDS,healerBlocked} from './mountainHealerWork.js';
import {mountainHealerAvailable,canonicalMountainHealerWorkCommand} from './mountainHealerWorkCommands.js';
export function mountainHealerPeople(map,s){return [...(spaces[map]?.people||[]).filter(p=>!HEALER_DYNAMIC_IDS.includes(p.id)),...Object.entries(s.work.actors).filter(([,a])=>a.map===map).map(([role,a])=>({id:actors[role].person,...a}))];}
export function mountainHealerCanWrite(o,s,demo=false){const t=mountainHealerTurn(s),c=mountainHealerConversation(s);return Boolean(t?.familiarWrite&&(demo||o.profile!=='beginner'&&t.choices.every(id=>s.practised.includes(id))&&c.words.every(id=>o.words?.[id]?.modalities?.read?.taughtAt)));}
export const writtenMountainHealerReply=(s,text)=>mountainHealerTurn(s)?.choices.find(id=>normalizeModelReply(MOUNTAIN_HEALER_LINES[id]?.ar)===normalizeModelReply(text))||null;
export function canonicalMountainHealerCommand(state,e,demo=false,physical={}){
 const o=demo?state.demo?.opening:state.opening,s=state.oasisJourney?.mountainHealer||freshMountainHealer();
 if(!e||!o?.position||!mountainHealerAvailable(state,demo)||state.time?.isPaused||physical.halted)return null;
 if(e.type==='skip')return demo&&MOUNTAIN_HEALER_DEMO_SKIPS.includes(e.id)&&(e.variant===undefined||['inside','shade'].includes(e.variant))&&(e.order===undefined||HEALER_ORDERS.includes(e.order))?{type:e.type,id:e.id,variant:s.variant||e.variant||'inside',order:s.order||e.order||'chair-first'}:null;
 if(['worker-step','worker-warp','worker-arrived'].includes(e.type))return canonicalMountainHealerWorkCommand(state,e,demo,physical);
 // Only completed conversation turns can own these help consequences.
 if(['record-requests','revise-request','confirm-plan','deliver-message','confirm-help','report-help','skip'].includes(e.type))return null;
 const map=spaces[o.map],people=mountainHealerPeople(o.map,s);
 if(!map||healerBlocked(o.map,o.position.x,o.position.y)||people.some(p=>p.x===o.position.x&&p.y===o.position.y)||physical.entityTargets?.some(p=>p.map===o.map&&p.x===o.position.x&&p.y===o.position.y))return null;
 const near=t=>{const b=t?.on?map.objects.find(p=>p.id===t.on):t;if(!b)return false;const p=o.position;return Math.max(b.x-p.x,0,p.x-b.x-(b.w||1)+1)+Math.max(b.y-p.y,0,p.y-b.y-(b.h||1)+1)<=1;};
 const person=id=>people.some(p=>p.id===id&&near(p)),object=id=>map.objects.some(p=>p.id===id&&near(p));
 const taught=ids=>demo||ids.every(id=>o.words?.[id]?.taughtAt&&o.words[id].modalities?.[wordModality(o,id)]?.taughtAt);
 if(e.type==='start')return s.phase==='idle'&&person('courtsihamsteward')&&['inside','shade'].includes(e.variant)&&HEALER_ORDERS.includes(e.order)?{type:e.type,variant:e.variant,order:e.order}:null;
 if(e.type==='meet'){
  const expected={'find-quiet':'courtbadrvisitor','find-family':'courtruqayyavisitor','find-steward':'courtsihamsteward','find-healer':'courtanwarhealer','find-plan':'courtsihamsteward','find-relative':'courtmunaaccompanier','find-help':'courtbadrvisitor','find-report':'courtsihamsteward'}[s.phase];
  return expected&&e.person===expected&&person(expected)?{type:e.type,person:expected,map:o.map}:null;
 }
 const reading=mountainHealerReadings(s).find(r=>r.id===e.id);
 if(['reading-model','reading'].includes(e.type)){
  if(!s.reported||!reading||o.map!==reading.map||!object(reading.object)||!taught(reading.words))return null;
  return e.type==='reading-model'?reading.models.includes(e.line)?{type:e.type,id:reading.id,line:e.line,map:o.map}:null:reading.models.includes(e.selected)?{type:e.type,id:reading.id,selected:e.selected,map:o.map}:null;
 }
 const c=mountainHealerConversation(s),t=mountainHealerTurn(s);
 if(['hear','help','model','replay','answer'].includes(e.type)){
  if(!c||!t||e.id!==c.id||e.turn!==s.turn||e.revision!==s.revision||o.map!==c.map||!person(c.person)||!taught(c.words))return null;
  const context={map:o.map,person:c.person,id:c.id,turn:s.turn,revision:s.revision};
  if(e.type==='answer'){
   if(!['selected','written'].includes(e.mode)||e.mode==='written'&&(!mountainHealerCanWrite(o,s,demo)||typeof e.text!=='string'||e.text.length>600))return null;
   const selected=e.mode==='written'?writtenMountainHealerReply(s,e.text):e.selected;return t.choices.includes(selected)?{type:e.type,...context,selected,mode:e.mode,token:e.token,at:e.at}:null;
  }
  if(e.type==='model'&&!t.choices.includes(e.line)||e.type==='replay'&&e.line!==t.repeat)return null;
  return {type:e.type,...context,...(['model','replay'].includes(e.type)?{line:e.line}:{})};
 }
 if(e.type==='return')return s.reported&&Object.hasOwn(HEALER_RETURNS,e.id)&&person(HEALER_RETURNS[e.id])?{type:e.type,id:e.id,map:o.map}:null;
 if(e.type==='rest')return s.phase!=='idle'&&map.objects.some(p=>p.activity==='healer-rest'&&near(p))?{type:e.type,map:o.map}:null;
 if(e.type==='discover')return s.reported&&o.map==='healerspringwalk'&&object('healer-spring-pool')&&taught(['maa','nazafa'])?{type:e.type,map:o.map}:null;
 if(e.type==='personal')return s.reported&&['names','remembered-visit'].includes(e.id)&&person('courtsamargardener')&&taught(['nabta','inaya'])?{type:e.type,id:e.id,map:o.map}:null;
 return null;
}
