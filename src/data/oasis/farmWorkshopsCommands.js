import {FARM_WORKSHOPS_INSPECTIONS,FARM_WORKSHOPS_READING,FARM_WORKSHOPS_TALK_WORDS,farmWorkshopsCase,farmWorkshopsTurn,writtenFarmWorkshopsReply} from './farmWorkshops.js';
import {FARM_WORKSHOPS_WORDS} from './farmWorkshopsCurriculum.js';
import {FARM_WORKSHOPS_MAKER_STATIONS} from './farmWorkshopsPlaces.js';
import {farmWorkshopsMakerPositions,farmWorkshopsMakerAt} from './farmWorkshopsWork.js';
import {getOpeningMap,openingBlocked} from '../opening/placements.js';
import {NATIVE_WORDS} from './roadCurriculum.js';

export function canonicalFarmWorkshopsCommand(state,event,demo=false){
 if(!event||!demo&&(!state.opening.facts.animalCarePassed||!state.oasisJourney.campaign.pages.includes('desert_marketplace')))return null;
 const o=demo?state.demo.opening:state.opening,s=state.oasisJourney.farmWorkshops;
 if(!o||!s)return null;
 const c=farmWorkshopsCase(s),map=getOpeningMap(o.map,o.facts,null,undefined,state.oasisJourney),p=o.position;
 if(!map||!p)return null;
 const taught=ids=>demo||ids.every(id=>o.words[id]?.taughtAt);
 const near=target=>{
  if(openingBlocked(map,p.x,p.y))return false;
  const b=target.bounds||{x:target.x,y:target.y,width:1,height:1};
  return Math.max(b.x-p.x,0,p.x-b.x-b.width+1)+Math.max(b.y-p.y,0,p.y-b.y-b.height+1)<=1;
 };
 const by=predicate=>[...map.interactions,...map.people].some(t=>predicate(t)&&near(t));
 const plan=()=>o.map==='workshopcourt'&&by(t=>t.activity==='farm-workshops-plan');
 if(event.type==='maker-step'){
  const id=event.id,old=farmWorkshopsMakerPositions(s)[id];if(!old)return null;
  if(event.map!==old.map||!Number.isInteger(event.x)||!Number.isInteger(event.y)||!['up','down','left','right'].includes(event.dir)||Math.abs(event.x-old.x)+Math.abs(event.y-old.y)>1)return null;
  const region=getOpeningMap(old.map,{},null,undefined,state.oasisJourney),person=FARM_WORKSHOPS_MAKER_STATIONS[id].person;
  if(openingBlocked(region,event.x,event.y,false)||region.people.some(n=>n.id!==person&&n.x===event.x&&n.y===event.y)||o.map===old.map&&p.x===event.x&&p.y===event.y)return null;
  return {type:'maker-position',id,map:old.map,x:event.x,y:event.y,dir:event.dir};
 }
 if(event.type==='produce'){
  const minute=state.time?.totalGameMinutes;
  if(!c||event.id!==c.id||s.phase!=='producing'||!farmWorkshopsMakerAt(s,c.id)||!taught(FARM_WORKSHOPS_TALK_WORDS)||state.time?.isPaused||!Number.isSafeInteger(minute)||minute<0)return null;
  const last=s.productionMinute?.[c.id]??null;
  // Resume an untimed construction checkpoint by starting its real clock, never by fabricating elapsed work.
  if(last===null||minute<last)return {type:'production-clock',id:c.id,minute};
  if(minute<=last)return null;
  return {type:'produce',id:c.id,map:c.site,step:s.progress[c.id]+1,minute};
 }
 let allowed=false;
 if(['start','report'].includes(event.type))allowed=plan();
 if(event.type==='inspect')allowed=FARM_WORKSHOPS_INSPECTIONS.some(i=>i.id===event.id&&i.map===o.map)&&by(t=>t.inspection===event.id);
 if(['hear','help','model','replay','answer'].includes(event.type))allowed=Boolean(c&&farmWorkshopsTurn(s)&&plan()&&taught(FARM_WORKSHOPS_TALK_WORDS));
 if(['reserve','collect-input'].includes(event.type))allowed=Boolean(c&&event.id===c.id&&o.map===c.source&&taught(FARM_WORKSHOPS_TALK_WORDS)&&by(t=>t.case===c.id&&t.activity==='farm-workshops-source'));
 if(event.type==='place-input')allowed=Boolean(c&&event.id===c.id&&o.map===c.site&&farmWorkshopsMakerAt(s,c.id)&&taught(FARM_WORKSHOPS_TALK_WORDS)&&by(t=>t.case===c.id&&t.activity==='farm-workshops-station'));
 if(event.type==='collect-output')allowed=Boolean(c&&event.id===c.id&&o.map===c.site&&farmWorkshopsMakerAt(s,c.id)&&taught([...FARM_WORKSHOPS_TALK_WORDS,'jahiz',c.id==='mill'?'daqiq':'siniyya'])&&by(t=>t.case===c.id&&t.activity==='farm-workshops-station'));
 if(event.type==='deliver')allowed=Boolean(c&&event.id===c.id&&o.map===c.destination&&taught(FARM_WORKSHOPS_TALK_WORDS)&&by(t=>t.case===c.id&&t.activity==='farm-workshops-deliver'));
 if(event.type==='return')allowed=({miller:'farmmill',joiner:'farmjoinery',store:'workshopseedstore',court:'workshopcourt'})[event.id]===o.map&&by(t=>t.returnId===event.id||event.id==='court'&&t.activity==='farm-workshops-plan'||event.id==='miller'&&t.case==='mill'&&t.activity==='farm-workshops-maker'||event.id==='joiner'&&t.case==='joinery'&&t.activity==='farm-workshops-maker');
 const r=FARM_WORKSHOPS_READING.find(r=>r.id===event.id);
 if(['reading-model','reading'].includes(event.type))allowed=Boolean(o.map==='apprenticehome'&&r&&taught(r.words)&&by(t=>t.activity==='farm-workshops-reading'));
 if(event.type==='personal')allowed=o.map==='apprenticehome'&&taught(['athhan','ujahhiz'])&&by(t=>t.activity==='farm-workshops-personal');
 if(event.type==='discover')allowed=o.map==='millroute'&&by(t=>t.activity==='farm-workshops-discover');
 if(event.type==='skip')allowed=demo;
 if(!allowed)return null;
 if(event.type==='answer')return {type:'answer',id:event.id,turn:event.turn,selected:event.mode==='written'?writtenFarmWorkshopsReply(s,event.text,{...NATIVE_WORDS,...FARM_WORKSHOPS_WORDS}):event.selected,mode:event.mode,token:event.token,at:event.at};
 const keys={start:[],report:['id'],inspect:['id'],hear:['id','turn'],help:[],model:['id'],replay:[],reserve:['id','input','quantity'],'collect-input':['id','input','quantity'],'place-input':['id','input','quantity'],'collect-output':['id','output','quantity'],deliver:['id','output','quantity'],return:['id'],'reading-model':['id','line'],reading:['id','selected'],personal:['id'],discover:[],skip:['id']}[event.type];
 if(!keys)return null;
 const canonical={type:event.type,map:o.map,...Object.fromEntries(keys.map(k=>[k,event[k]]))};
 if(event.type==='place-input'){
  if(!Number.isSafeInteger(state.time?.totalGameMinutes)||state.time.totalGameMinutes<0)return null;
  canonical.minute=state.time.totalGameMinutes;
 }
 return canonical;
}
