// Current registered scene recipes from actual canonical controller steps.
// Teaching, earlier story, approach squares and clock minutes are explicit fixtures.
import assert from 'node:assert/strict';
import {freshOasisJourney} from '../src/data/oasis/journey.js';
import {freshOpeningLearning} from '../src/data/opening/learning.js';
import {NATIVE_WORDS} from '../src/data/oasis/roadCurriculum.js';
import {BEDOUIN_HERDS_DISTRICT,BEDOUIN_HERDS_WORDS} from '../src/data/oasis/bedouinHerdsCurriculum.js';
import {freshBedouinHerds,validateBedouinHerds,applyBedouinHerdsEvent,bedouinHerdsConversation,bedouinHerdsTurn,bedouinHerdsLine} from '../src/data/oasis/bedouinHerds.js';
import {canonicalBedouinHerdsCommand,bedouinHerdsCanWrite} from '../src/data/oasis/bedouinHerdsCommands.js';
import {BEDOUIN_HERDS_SPACES as spaces,BEDOUIN_HERDS_IDS as ids,BEDOUIN_HERDS_ART as assets,BEDOUIN_HERDS_CAST as cast,BEDOUIN_HERDS_STATIONS as stations,BEDOUIN_HERDS_GROUPS as groups} from '../src/data/oasis/bedouinHerdsPlaces.js';
import {bedouinHerdsAnimals,herdSamePlace,herdFeet,herdTerrainBlocked,herdMoveIsAuthored} from '../src/data/oasis/bedouinHerdsWork.js';
import {projectBedouinHerdsSpace,projectBedouinHerdsMap} from '../src/data/oasis/bedouinHerdsProjection.js';
import {BedouinHerdsWorkers} from '../src/game/systems/BedouinHerdsWorkers.js';
import {NativeGridWalker} from '../src/game/systems/NativeGridWalker.js';
import {nativeSpaceBlocked} from '../src/data/oasis/nativePlaceTools.js';
import {buildOpeningPlacements,openingBlocked,OPENING_PLACE_IDS} from '../src/data/opening/placements.js';

export function bedouinHerdsStillRecipes(){
assert(Object.keys(ids).every(id=>OPENING_PLACE_IDS.includes(id)));
const compiled=buildOpeningPlacements({spaces,ids,assets,cast});
const data={...compiled,maps:Object.fromEntries(Object.keys(ids).map(id=>[id,compiled.maps[id]]))};
const states={},records={},branches={};let nonce=0;
const capture=(id,save,map,player)=>{
 const projected=projectBedouinHerdsMap(data.maps[map],save,data.maps);
 assert(!openingBlocked(projected,player.x,player.y),id+' camera square');
 assert(!projected.people.some(p=>p.x===player.x&&p.y===player.y),id+' player covers person');
 states['camp-herds-'+id]={map,player,views:[['phone',390,844,2],['laptop',1280,768,4],['monitor',1920,1080,4]],journey:{campHerds:structuredClone(save)},evidence:'actual canonical controller squares; earlier story, taught words, model acknowledgements, approach positions and later clock minutes are fixtures, not browser learning or earned progress'};records[id]=structuredClone(save);
};

for(const variant of Object.keys(groups)){
 let state={opening:freshOpeningLearning(),oasisJourney:freshOasisJourney(),time:{totalGameMinutes:360,isPaused:false},settings:{reducedMotion:false}};
 Object.assign(state.opening,{profile:'reader',map:'herdgate',position:{x:26,y:25,dir:'up'},facts:{farmlandMasterPassed:true,campWelcomePassed:true},words:Object.fromEntries(BEDOUIN_HERDS_DISTRICT.words.map(id=>[id,{taughtAt:1,primary:'read',modalities:{read:{taughtAt:1}}}]))});
 state.oasisJourney.campaign.pages=['oasis_village','ancient_library','desert_marketplace','farmland'];state.oasisJourney.campaign.met=[...state.oasisJourney.campaign.pages];
 const work=()=>state.oasisJourney.campHerds;
 const dispatch=(event,physical={})=>{
  const e=canonicalBedouinHerdsCommand(state,event,false,physical);
  if(!e)return null;
  applyBedouinHerdsEvent(work(),e);assert.deepEqual(validateBedouinHerds(work()),work());return e;
 };
 const command=event=>{const result=dispatch(event);assert(result,'Rejected source event '+JSON.stringify(event));return result;};
 let player=null;
 const at=(map,position)=>{Object.assign(state.opening,{map,position});player=null;};
 const getPlayer=()=>player||(player={map:state.opening.map,walker:new NativeGridWalker(state.opening.position,()=>false)});
 const near=(id,person=false)=>{
  for(const map of Object.keys(ids)){
   const space=projectBedouinHerdsSpace(map,work()),o=(person?space.people:space.objects).find(p=>p.id===id);if(!o)continue;
   const t=o.on?space.objects.find(p=>p.id===o.on):o,cells=[];
   for(let x=t.x;x<t.x+(t.w||1);x++)cells.push([x,t.y-1],[x,t.y+(t.h||1)]);
   for(let y=t.y;y<t.y+(t.h||1);y++)cells.push([t.x-1,y],[t.x+(t.w||1),y]);
   const p=cells.find(([x,y])=>!nativeSpaceBlocked(space,x,y)&&!space.people.some(p=>p.x===x&&p.y===y));
   assert(p,id+' approach');at(map,{x:p[0],y:p[1],dir:'up'});return;
  }
  throw Error('Missing source subject '+id);
 };
 const answer=()=>{
  const s=work(),c=bedouinHerdsConversation(s),t=bedouinHerdsTurn(s),ctx={id:c.id,turn:s.turn};
  command({type:'hear',...ctx});for(const line of t.choices)command({type:'model',...ctx,line});if(t.repeat)command({type:'replay',...ctx,line:t.repeat});
  const written=bedouinHerdsCanWrite(state.opening,s);
  command({type:'answer',...ctx,mode:written?'written':'selected',...(written?{text:bedouinHerdsLine(t.answer,{...NATIVE_WORDS,...BEDOUIN_HERDS_WORDS}).ar}:{selected:t.answer}),token:'source-herds:'+ ++nonce,at:nonce+1});
 };
 const agree=()=>{while(bedouinHerdsTurn(work()))answer();};
 command({type:'start',variant});agree();
 for(const person of ['burhanroutescribe','anisfeedkeeper','sahlaherder']){near(person,true);command({type:'meet',person});agree();}
 assert.equal(work().phase,'fetch-feed');at('resttent',{x:13,y:12,dir:'up'});
 let controller=new BedouinHerdsWorkers(()=>state,getPlayer,dispatch),ticks=0;
 const trace=[],restores=[],remaining=bedouinHerdsAnimals(work()).filter(a=>a.group!==variant);
 const restore=reason=>{
  state=JSON.parse(JSON.stringify(state));state.oasisJourney.campHerds=validateBedouinHerds(work());player=null;
  controller=new BedouinHerdsWorkers(()=>state,getPlayer,dispatch);
  restores.push({tick:ticks,phase:work().phase,progress:work().progress,waterProgress:work().waterProgress,reason});
 };
 const snapshot=(name,map,x,y)=>capture(variant+'-'+name,work(),map,{x,y,dir:'up'});
 const tick=()=>{
  const before=structuredClone(work()),old=bedouinHerdsAnimals(before);controller.tick(50);ticks++;
  const current=bedouinHerdsAnimals(work()),occupied=new Map();
  for(const p of [{id:'herder',width:1,...work().herder},...current,...controller.physical().entityTargets])for(const f of herdFeet(p)){
   assert(!herdTerrainBlocked(f.map,f.x,f.y),p.id+' terrain');
   const key=f.map+':'+f.x+','+f.y;assert(!occupied.has(key)||occupied.get(key)===p.id,p.id+' overlapping reservation');occupied.set(key,p.id);
  }
  for(const p of current)assert(herdMoveIsAuthored(old.find(o=>o.id===p.id),p),p.id+' authored transition');
  assert.deepEqual(current.filter(a=>a.group!==variant),remaining);
  if(JSON.stringify(before)!==JSON.stringify(work()))trace.push({tick:ticks,phase:work().phase,progress:work().progress,herder:structuredClone(work().herder),animals:current,stock:structuredClone(work().stock),minute:state.time.totalGameMinutes});
  if([35,260,650,1100].includes(ticks)){
   restore('commute');
  }
  const row=groups[variant].home.y;
  if(before.phase==='fetch-feed'&&work().collected)snapshot('feed-collected','feedshelter',10,12);
  if(before.progress!==35&&work().progress===35){snapshot('on-route','grazingroute',63,row+2);restore('partial escort');}
  if(before.progress!==51&&work().progress===51){snapshot('front-crossed','waterstop',8,row+2);snapshot('back-on-route','grazingroute',73,row+2);restore('members in two places');}
  if(before.phase!=='water-work'&&work().phase==='water-work')snapshot('at-water','waterstop',33,row+2);
 };
 while(work().phase!=='water-work'&&ticks<2500)tick();assert.equal(work().phase,'water-work');
 assert.deepEqual(work().stock,{feed:3,water:2});
 tick();assert.equal(work().waterProgress,0);state.time.totalGameMinutes++;tick();assert.equal(work().waterProgress,1);restore('partial watering');
 state.time.totalGameMinutes++;tick();assert.equal(work().phase,'inspect-herd');snapshot('water-used','waterstop',33,groups[variant].home.y+2);
 near(groups[variant].members[0]);command({type:'inspect',member:groups[variant].members[0]});near('suadwaterkeeper',true);command({type:'meet',person:'suadwaterkeeper'});agree();
 at('resttent',{x:13,y:12,dir:'up'});
 while(!herdSamePlace(work().herder,stations.herder.home)&&ticks<4000)tick();assert(herdSamePlace(work().herder,stations.herder.home));snapshot('reported-home','grazingroute',38,16);
 assert.equal(work().attempts.filter(a=>a.correct).length,21);assert.equal(work().repetitions,4);assert.equal(work().attempts.filter(a=>a.mode==='written').length,4);assert.deepEqual(work().stock,{feed:3,water:1});
 branches[variant]={ticks,restores,trace,final:structuredClone(work()),correctReplies:21,repetitions:4,familiarWritten:4,unselectedGroupUnchanged:true};
}
assert.equal(Object.keys(states).length,14);return states;
}
