import {wordModality} from '../opening/learning.js';
import {normalizeModelReply} from '../opening/modelReply.js';
import {freshMountainPass,mountainPassConversation,mountainPassTurn,mountainPassReadings,PASS_RETURNS,PASS_VARIANTS,PASS_WEATHER_VARIANTS,PASS_SHELTER_VARIANTS,MOUNTAIN_PASS_LINES,MOUNTAIN_PASS_DEMO_SKIPS} from './mountainPass.js';
import {MOUNTAIN_PASS_SPACES as spaces,MOUNTAIN_PASS_GUIDE as guide,MOUNTAIN_PASS_ROUTES as routes} from './mountainPassPlaces.js';
import {mountainPassAvailable,canonicalMountainPassWorkCommand} from './mountainPassWorkCommands.js';
import {passBlocked} from './mountainPassWork.js';
export function mountainPassPeople(map,s){return [...(spaces[map]?.people||[]).filter(p=>p.id!==guide.person),...(s.work.guide.map===map?[{id:guide.person,...s.work.guide}]:[])];}
export function mountainPassCanWrite(o,s,demo=false){const t=mountainPassTurn(s),c=mountainPassConversation(s);return Boolean(t?.familiarWrite&&(demo||o.profile!=='beginner'&&t.choices.every(id=>s.practised.includes(id))&&c.words.every(id=>o.words?.[id]?.modalities?.read?.taughtAt)));}
export const writtenMountainPassReply=(s,text)=>mountainPassTurn(s)?.choices.find(id=>normalizeModelReply(MOUNTAIN_PASS_LINES[id]?.ar)===normalizeModelReply(text))||null;
export function canonicalMountainPassCommand(root,e,demo=false,physical={}){
 const o=demo?root.demo?.opening:root.opening,s=root.oasisJourney?.mountainPass||freshMountainPass();
 if(!e||!o?.position||!mountainPassAvailable(root,demo)||root.time?.isPaused||physical.halted)return null;
 if(e.type==='skip'){
  if(!demo||!MOUNTAIN_PASS_DEMO_SKIPS.includes(e.id))return null;
  const choices={variant:PASS_VARIANTS,route:Object.keys(routes),weatherVariant:PASS_WEATHER_VARIANTS,shelterVariant:PASS_SHELTER_VARIANTS};
  for(const[k,values]of Object.entries(choices))if(e[k]!==undefined&&(!values.includes(e[k])||s.phase!=='idle'&&e[k]!==s[k]))return null;
  return {type:e.type,id:e.id,variant:s.variant||e.variant||'wrong-time',route:s.route||e.route||'shelter-first',weatherVariant:s.weatherVariant||e.weatherVariant||'east-wet',shelterVariant:s.shelterVariant||e.shelterVariant||'sami-quiet'};
 }
 if(s.phase!=='idle'&&!demo&&(s.weatherVariant!==root.oasisJourney?.mountainWeather?.variant||s.shelterVariant!==root.oasisJourney?.mountainShelter?.variant))return null;
 if(['guide-step','guide-warp','guide-arrived','check-stop'].includes(e.type))return e.type==='check-stop'&&s.phase!=='check-'+e.stop?null:canonicalMountainPassWorkCommand(root,e,demo,physical);
 // These consequences belong to completed conversations, never to a caller's claimed flag.
 if(['start-guide','agree-rehearsal','agree-summary','hear-retelling','correct-retelling','agree-condition','report-rehearsal'].includes(e.type))return null;
 const map=spaces[o.map],people=mountainPassPeople(o.map,s);
 if(!map||passBlocked(o.map,o.position.x,o.position.y)||people.some(p=>p.x===o.position.x&&p.y===o.position.y)||physical.entityTargets?.some(p=>p.map===o.map&&p.x===o.position.x&&p.y===o.position.y))return null;
 const near=t=>{const b=t?.on?map.objects.find(p=>p.id===t.on):t;if(!b)return false;const p=o.position;return Math.max(b.x-p.x,0,p.x-b.x-(b.w||1)+1)+Math.max(b.y-p.y,0,p.y-b.y-(b.h||1)+1)<=1;};
 const person=id=>people.some(p=>p.id===id&&near(p)),object=id=>map.objects.some(p=>p.id===id&&near(p));
 const taught=ids=>demo||ids.every(id=>o.words?.[id]?.taughtAt&&o.words[id].modalities?.[wordModality(o,id)]?.taughtAt);
 if(e.type==='start'){
  const weatherVariant=demo?e.weatherVariant||'east-wet':root.oasisJourney?.mountainWeather?.variant,shelterVariant=demo?e.shelterVariant||'sami-quiet':root.oasisJourney?.mountainShelter?.variant;
  return s.phase==='idle'&&person(PASS_RETURNS.coordinator)&&PASS_VARIANTS.includes(e.variant)&&Object.hasOwn(routes,e.route)&&PASS_WEATHER_VARIANTS.includes(weatherVariant)&&PASS_SHELTER_VARIANTS.includes(shelterVariant)?{type:e.type,variant:e.variant,route:e.route,weatherVariant,shelterVariant}:null;
 }
 if(e.type==='meet'){
  const c=s.phase.startsWith('find-')?mountainPassConversation({...s,phase:s.phase.slice(5)+'-talk'}):null;
  return c&&o.map===c.map&&e.person===c.person&&person(c.person)?{type:e.type,person:c.person,map:o.map}:null;
 }
 const c=mountainPassConversation(s),t=mountainPassTurn(s);
 if(['hear','help','model','replay','answer'].includes(e.type)){
  if(!c||!t||e.id!==c.id||e.turn!==s.turn||e.revision!==s.revision||o.map!==c.map||!person(c.person)||!taught(c.words))return null;
  const context={map:o.map,person:c.person,id:c.id,turn:s.turn,revision:s.revision};
  if(e.type==='answer'){
   if(!['selected','written'].includes(e.mode)||e.mode==='written'&&(!mountainPassCanWrite(o,s,demo)||typeof e.text!=='string'||e.text.length>600))return null;
   const selected=e.mode==='written'?writtenMountainPassReply(s,e.text):e.selected;return t.choices.includes(selected)?{type:e.type,...context,selected,mode:e.mode,token:e.token,at:e.at}:null;
  }
  if(e.type==='model'&&!t.choices.includes(e.line)||e.type==='replay'&&e.line!==t.repeat)return null;
  return {type:e.type,...context,...(['model','replay'].includes(e.type)?{line:e.line}:{})};
 }
 const reading=mountainPassReadings(s).find(r=>r.id===e.id);
 if(['reading-model','reading'].includes(e.type)){
  if(!s.reported||!reading||o.map!==reading.map||!object(reading.object)||!taught(reading.words))return null;
  return e.type==='reading-model'?reading.models.includes(e.line)?{type:e.type,id:reading.id,line:e.line,map:o.map}:null:reading.models.includes(e.selected)?{type:e.type,id:reading.id,selected:e.selected,map:o.map}:null;
 }
 if(e.type==='return')return s.reported&&Object.hasOwn(PASS_RETURNS,e.id)&&person(PASS_RETURNS[e.id])?{type:e.type,id:e.id,map:o.map}:null;
 if(e.type==='rest')return s.phase!=='idle'&&map.objects.some(p=>p.activity==='pass-rest'&&near(p))?{type:e.type,map:o.map}:null;
 if(e.type==='discover')return s.reported&&o.map==='passcouncil'&&object('pass-council-earlier-card')&&taught(['tawaqqu','qarar'])?{type:e.type,map:o.map}:null;
 if(e.type==='personal')return s.reported&&['plan-memory','rest-memory'].includes(e.id)&&person(e.id==='plan-memory'?PASS_RETURNS.planner:PASS_RETURNS.attendant)&&taught(['haja','shart'])?{type:e.type,id:e.id,map:o.map}:null;
 return null;
}
