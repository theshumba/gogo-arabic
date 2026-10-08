import {describe,it,expect} from 'vitest';
import {configureStore} from '@reduxjs/toolkit';
import openingReducer,{startOpeningTrial,answerOpeningTrial} from '../../store/slices/openingSlice.js';
import journeyReducer,{farmWorkshopsCommand} from '../../store/slices/oasisJourneySlice.js';
import timeReducer,{tickTime,setPaused} from '../../store/slices/timeSlice.js';
import {freshOpeningLearning,applyOpeningAnswer} from '../opening/learning.js';
import {NATIVE_TRIALS,NATIVE_TRIAL_MOMENTS} from '../oasis/districtTrials.js';
import {freshOasisJourney,validateOasisJourney} from '../oasis/journey.js';
import {FARM_WORKSHOPS_DISTRICT} from '../oasis/farmWorkshopsCurriculum.js';
import {freshFarmWorkshops,applyFarmWorkshopsEvent,validateFarmWorkshops,farmWorkshopsTurn,FARM_WORKSHOPS_CASES,FARM_WORKSHOPS_INSPECTIONS,FARM_WORKSHOPS_TALK_WORDS,FARM_WORKSHOPS_LINES,FARM_WORKSHOPS_READING,farmWorkshopsStock,farmWorkshopsCargo} from '../oasis/farmWorkshops.js';
import {canonicalFarmWorkshopsCommand} from '../oasis/farmWorkshopsCommands.js';
import {farmWorkshopsMakerAt,farmWorkshopsMakerPositions} from '../oasis/farmWorkshopsWork.js';
import {FARM_WORKSHOPS_SPACES,FARM_WORKSHOPS_MAKER_STATIONS} from '../oasis/farmWorkshopsPlaces.js';
import {nativeSpaceBlocked} from '../oasis/nativePlaceTools.js';
import {getOpeningMap,openingBlocked} from '../opening/placements.js';
import {FarmWorkshopsWorkers} from '../../game/systems/FarmWorkshopsWorkers.js';
import {NativeGridWalker} from '../../game/systems/NativeGridWalker.js';

// Chapter, taught candidate words, model completions and player positions are explicit fixtures.
// These checks do not claim a normal learning journey or actual audio completion.
const fixture=(map='workshopcourt',work=freshFarmWorkshops(),position={x:35,y:23,dir:'up'})=>{
 const opening=freshOpeningLearning();Object.assign(opening,{map,position});opening.facts.animalCarePassed=true;
 opening.words=Object.fromEntries(FARM_WORKSHOPS_DISTRICT.words.map(id=>[id,{taughtAt:1}]));
 const oasisJourney=freshOasisJourney();oasisJourney.farmWorkshops=work;oasisJourney.campaign.met=['desert_marketplace'];oasisJourney.campaign.pages=['desert_marketplace'];
 return {opening,oasisJourney,time:{totalGameMinutes:360,isPaused:false,speedMultiplier:1}};
};
const make=s=>configureStore({reducer:{opening:openingReducer,oasisJourney:journeyReducer,time:timeReducer},preloadedState:structuredClone(s)});
const at=(st,map,position)=>{const s=structuredClone(st.getState());Object.assign(s.opening,{map,position});return make(s);};
const work=st=>st.getState().oasisJourney.farmWorkshops;
const call=(st,e)=>st.dispatch(farmWorkshopsCommand(e));
const refused=(st,e)=>{const before=structuredClone(st.getState());call(st,e);expect(st.getState()).toEqual(before);};
const observed=()=>{const s=freshFarmWorkshops();applyFarmWorkshopsEvent(s,{type:'start'});FARM_WORKSHOPS_INSPECTIONS.forEach(i=>applyFarmWorkshopsEvent(s,{type:'inspect',...i}));return s;};
let nonce=0;
const agree=s=>{for(let turn=0;turn<7;turn++){
 const t=farmWorkshopsTurn(s),id=FARM_WORKSHOPS_CASES[s.reports.length].id;applyFarmWorkshopsEvent(s,{type:'hear',id,turn});t.choices.forEach(id=>applyFarmWorkshopsEvent(s,{type:'model',id}));if(t.repeat)applyFarmWorkshopsEvent(s,{type:'replay'});
 applyFarmWorkshopsEvent(s,{type:'answer',id,turn,selected:t.answer,mode:turn===6?'written':'selected',token:'workshop-command:'+ ++nonce,at:1});
 }return s;};
const controller=st=>new FarmWorkshopsWorkers(()=>st.getState(),()=>({map:st.getState().opening.map,walker:new NativeGridWalker(st.getState().opening.position,()=>false)}),e=>call(st,e));
const run=(st,id,station='site',w=controller(st),trace=[])=>{
 for(let tick=0;tick<200&&!farmWorkshopsMakerAt(work(st),id,station);tick++){
  w.tick(50);expect(validateOasisJourney(st.getState().oasisJourney)).toEqual(st.getState().oasisJourney);
  trace.push({...farmWorkshopsMakerPositions(work(st))[id]});const occupied=new Set();
  for(const [other,walker]of w.walkers){const map=farmWorkshopsMakerPositions(work(st))[other].map;
   const own=new Map([walker.position,walker.motion?.to].filter(Boolean).map(p=>[map+':'+p.x+','+p.y,p]));
   for(const [key,p]of own){expect(occupied.has(key)).toBe(false);occupied.add(key);expect(openingBlocked(getOpeningMap(map),p.x,p.y,false)).toBe(false);expect(w.occupied(map,p.x,p.y)).toBe(true);const player=st.getState().opening;expect(player.map===map&&player.position.x===p.x&&player.position.y===p.y).toBe(false);}
  }
 }
 expect(farmWorkshopsMakerAt(work(st),id,station)).toBe(true);return w;
};
const millInput=()=>({id:'mill',input:'wheat-parcel',quantity:1});
const millOutput=()=>({id:'mill',output:'flour-parcel',quantity:1});
const carriedMill=()=>{const s=agree(observed());for(const type of ['reserve','collect-input'])applyFarmWorkshopsEvent(s,{type,...millInput(),map:'workshopseedstore'});return s;};
const placedMill=()=>{const s=carriedMill();s.makers.mill={...FARM_WORKSHOPS_MAKER_STATIONS.mill.site};applyFarmWorkshopsEvent(s,{type:'place-input',...millInput(),map:'farmmill',minute:360});return s;};

describe('Workshop physical handoffs and shared-clock makers',()=>{
 it('requires both delivered reports and four supported studies for normal readiness without word strength',()=>{
  const s=freshFarmWorkshops();applyFarmWorkshopsEvent(s,{type:'skip',id:'work'},true);
  const st=make(fixture('apprenticehome',s,{x:8,y:11,dir:'up'})),words=structuredClone(st.getState().opening.words);
  for(const r of FARM_WORKSHOPS_READING){
   call(st,{type:'reading',id:r.id,selected:r.answer});expect(work(st).readings.includes(r.id)).toBe(false);
   r.models.forEach(line=>call(st,{type:'reading-model',id:r.id,line}));call(st,{type:'reading',id:r.id,selected:r.answer});
   expect(Boolean(st.getState().opening.facts.farmWorkshopsReady)).toBe(r===FARM_WORKSHOPS_READING.at(-1));
  }
  expect(st.getState().opening.words).toEqual(words);expect(st.getState().opening.facts.farmWorkshopsPassed).toBeUndefined();
 });
 it('retains delayed recall, all taught words, 97 percent strength, perfect answers and calm restore',()=>{
  const at=1700000000000,o=freshOpeningLearning();o.profile='reader';o.facts={delivered:true,animalCarePassed:true,farmWorkshopsReady:true};
  for(const id of FARM_WORKSHOPS_DISTRICT.words)o.words[id]={heardAt:at,taughtAt:at,primary:'read',modalities:{read:{taughtAt:at,assisted:0,independent:0,dueAt:at+120000}}};
  const event={district:'farmWorkshops',words:FARM_WORKSHOPS_DISTRICT.words,token:'workshop-trial',at:at+120000,calm:true};
  expect(openingReducer(structuredClone(o),startOpeningTrial(event)).trial).toBeNull();
  for(const id of FARM_WORKSHOPS_DISTRICT.words)applyOpeningAnswer(o,{id,correct:true,modality:'read',at:at+120000,token:'workshop-recall:'+id});
  for(const fact of ['animalCarePassed','farmWorkshopsReady']){const missing=structuredClone(o);delete missing.facts[fact];expect(openingReducer(missing,startOpeningTrial(event)).trial).toBeNull();}
  const untaught=structuredClone(o);delete untaught.words.qamh;expect(openingReducer(untaught,startOpeningTrial(event)).trial).toBeNull();
  let next=openingReducer(o,startOpeningTrial(event));expect(next.trial.deadline).toBeNull();
  for(const [i,id]of FARM_WORKSHOPS_DISTRICT.words.entries()){if(i===8)next=JSON.parse(JSON.stringify(next));next=openingReducer(next,answerOpeningTrial({id,correct:true,token:'workshop-answer:'+i,at:at+121000}));}
  expect(next.facts.farmWorkshopsPassed).toBe(true);
  const failed=openingReducer(o,startOpeningTrial({...event,token:'failed'}));expect(openingReducer(failed,answerOpeningTrial({id:FARM_WORKSHOPS_DISTRICT.words[0],correct:false,token:'miss',at:at+121000})).facts.farmWorkshopsPassed).toBeUndefined();
  expect(NATIVE_TRIALS.farmWorkshops.strong).toBe(.97);expect(NATIVE_TRIAL_MOMENTS.farmWorkshops).toMatchObject({map:'workshopcourt',activity:'farm-workshops-plan',trial:true});
 });
 it('opens the actual pasture road after the Animal pass and third page, returning safely off its portal',()=>{
  const pasture=getOpeningMap('pastureroute'),road=pasture.interactions.find(i=>i.id==='farm-workshops-arrival-path');
  expect(road.requires).toEqual(['animalCarePassed']);expect(road.requiresMasterPage).toBe('desert_marketplace');expect(road.warp).toEqual({to:'workshopcourt',x:7,y:30,dir:'right'});
  expect(openingBlocked(getOpeningMap('workshopcourt'),7,30)).toBe(false);
  const back=getOpeningMap('workshopcourt').interactions.find(i=>i.id==='farm-workshops-animal-return');expect(back.warp).toEqual({to:'pastureroute',x:68,y:38,dir:'left'});expect(openingBlocked(pasture,68,38)).toBe(false);
  expect([back.warp.x,back.warp.y]).not.toEqual([road.x,road.y]);
 });
 it('keeps saved and compiled floor, furniture and doorway collision identical',()=>{
  for(const [id,space]of Object.entries(FARM_WORKSHOPS_SPACES)){const map=getOpeningMap(id);for(let y=0;y<space.h;y++)for(let x=0;x<space.w;x++)expect(nativeSpaceBlocked(space,x,y),id+':'+x+','+y).toBe(openingBlocked(map,x,y,false));}
 });
 it('requires the actual chapter, page and nearby coordinator, ignoring payload locations',()=>{
  for(const edit of [s=>delete s.opening.facts.animalCarePassed,s=>s.oasisJourney.campaign.pages=[],s=>s.opening.map='farmmill',s=>s.opening.position={x:60,y:30,dir:'left'},s=>s.opening.position={x:35,y:22,dir:'up'}]){const s=fixture();edit(s);refused(make(s),{type:'start',map:'workshopcourt',x:35,y:23});}
  const st=make(fixture());call(st,{type:'start',map:'farmmill'});expect(work(st).phase).toBe('inspecting');
 });
 it('inspects actual nearby objects and rejects a remote or wrong-room observation',()=>{
  const s=freshFarmWorkshops();applyFarmWorkshopsEvent(s,{type:'start'});
  for(const [map,p]of [['farmmill',{x:7,y:14,dir:'up'}],['workshopseedstore',{x:10,y:15,dir:'up'}]])refused(make(fixture(map,s,p)),{type:'inspect',id:'wheat-stock',map:'workshopseedstore'});
  const st=make(fixture('workshopseedstore',s,{x:7,y:11,dir:'up'}));call(st,{type:'inspect',id:'wheat-stock',map:'farmmill'});expect(work(st).inspected).toEqual(['wheat-stock']);
 });
 it('requires all taught alternatives and saves canonical familiar writing without raw text',()=>{
  for(const id of FARM_WORKSHOPS_TALK_WORDS){const s=fixture('workshopcourt',observed());delete s.opening.words[id];refused(make(s),{type:'hear',id:'mill',turn:0});}
  const s=observed();applyFarmWorkshopsEvent(s,{type:'hear',id:'mill',turn:0});farmWorkshopsTurn(s).choices.forEach(id=>applyFarmWorkshopsEvent(s,{type:'model',id}));
  const st=make(fixture('workshopcourt',s));call(st,{type:'answer',id:'mill',turn:0,mode:'written',text:FARM_WORKSHOPS_LINES.fwCarryWheat.ar,selected:'fwCarryBoards',token:'canonical',at:1});
  expect(work(st).turn).toBe(1);expect(work(st).attempts[0].selected).toBe('fwCarryWheat');expect(JSON.stringify(st.getState())).not.toContain(FARM_WORKSHOPS_LINES.fwCarryWheat.ar);
 });
 it('reserves and collects finite input at the source without accepting forged distance or materials',()=>{
  const st=make(fixture('workshopseedstore',agree(observed()),{x:7,y:11,dir:'up'}));
  refused(st,{type:'collect-input',...millInput()});refused(st,{type:'reserve',...millInput(),quantity:2});
  refused(at(st,'farmmill',{x:7,y:14,dir:'up'}),{type:'reserve',...millInput(),map:'workshopseedstore'});
  call(st,{type:'reserve',...millInput()});expect(farmWorkshopsStock(work(st),'mill')).toMatchObject({reserved:1,atSource:2});
  call(st,{type:'collect-input',...millInput()});expect(farmWorkshopsCargo(work(st)).item).toBe('wheat-parcel');expect(farmWorkshopsStock(work(st),'mill').atSource).toBe(1);refused(st,{type:'collect-input',...millInput()});
 });
 it('walks the miller to the actual adjacent bench, saves each square and resumes a partial walk',()=>{
  const st=make(fixture('farmmill',carriedMill(),{x:7,y:14,dir:'up'})),w=controller(st);
  refused(st,{type:'place-input',...millInput()});for(let i=0;i<9;i++)w.tick(50);
  expect(work(st).makers.mill.x).toBe(13);const restored=make(JSON.parse(JSON.stringify(st.getState()))),trace=[];run(restored,'mill','site',controller(restored),trace);
  expect(trace.some(p=>p.x===12)).toBe(true);expect(getOpeningMap('farmmill',{},null,undefined,restored.getState().oasisJourney).people.find(p=>p.id==='marwanmiller')).toMatchObject({x:11,y:12,dir:'left'});
  call(restored,{type:'place-input',...millInput(),minute:9999});expect(work(restored).phase).toBe('producing');expect(work(restored).productionMinute.mill).toBe(360);expect(farmWorkshopsCargo(work(restored))).toBeNull();
 });
 it('reserves both current and next maker/player squares and waits when the service square is occupied',()=>{
  const st=make(fixture('farmmill',carriedMill(),{x:11,y:12,dir:'up'})),w=controller(st);for(let i=0;i<80;i++)w.tick(50);expect(farmWorkshopsMakerAt(work(st),'mill')).toBe(false);refused(st,{type:'place-input',...millInput()});
  const moving=make(fixture('farmmill',agree(observed()),{x:13,y:11,dir:'down'})),workers=controller(moving),player=new NativeGridWalker({x:13,y:11,dir:'down'},()=>false);player.step('down');workers.player=()=>({map:'farmmill',walker:player});
  expect(workers.blocked('mill','farmmill',13,11)).toBe(true);expect(workers.blocked('mill','farmmill',13,12)).toBe(true);
  const away=make(fixture('workshopcourt',agree(observed()))),free=controller(away);free.tick(50);const maker=free.walkers.get('mill');expect(maker.motion.to).toEqual({x:13,y:12});expect(free.occupied('farmmill',13,12)).toBe(true);expect(free.occupied('farmmill',14,12)).toBe(true);
  run(at(st,'farmmill',{x:7,y:14,dir:'up'}),'mill');
 });
 it('rejects teleport steps, other rooms, fractional squares, solids, residents and the player',()=>{
  const st=make(fixture('farmmill',agree(observed()),{x:13,y:12,dir:'left'}));
  for(const e of [{map:'farmmill',x:11,y:12},{map:'farmjoinery',x:13,y:12},{map:'farmmill',x:13.5,y:12},{map:'farmmill',x:13,y:12},{map:'farmmill',x:14,y:12,dir:'bad'}])refused(st,{type:'maker-step',id:'mill',dir:'left',...e});
  const saved=structuredClone(work(st));saved.makers.mill={map:'farmmill',x:11,y:10,dir:'left'};const atWall=make(fixture('workshopcourt',saved));refused(atWall,{type:'maker-step',id:'mill',map:'farmmill',x:10,y:10,dir:'left'});
  for(const p of [{map:'workshopseedstore',x:14,y:12,dir:'left'},{map:'farmmill',x:5,y:10,dir:'left'},{map:'farmmill',x:14.1,y:12,dir:'left'}]){const invalid=structuredClone(work(st));invalid.makers.mill=p;expect(()=>validateFarmWorkshops(invalid)).toThrow('maker');}
 });
 it('advances one sequential production beat only on a new shared minute, never on payload elapsed time',()=>{
  const st=make(fixture('farmmill',placedMill(),{x:7,y:14,dir:'up'})),w=controller(st);for(let i=0;i<200;i++)w.tick(50);expect(work(st).progress.mill).toBe(0);
  refused(st,{type:'produce',id:'mill',minute:9999,step:3,elapsed:999999,map:'farmjoinery'});refused(st,{type:'collect-output',...millOutput()});
  for(let step=1;step<=3;step++){st.dispatch(tickTime(1));w.tick(50);expect(work(st).progress.mill).toBe(step);for(let i=0;i<8;i++)w.tick(50);expect(work(st).progress.mill).toBe(step);}
  expect(work(st).phase).toBe('output-ready');expect(farmWorkshopsStock(work(st),'mill')).toMatchObject({consumed:1,atSource:1});refused(st,{type:'produce',id:'mill'});
 });
 it('pauses makers and production without accumulating elapsed work while time is paused',()=>{
  const st=make(fixture('farmmill',placedMill(),{x:7,y:14,dir:'up'})),w=controller(st);st.dispatch(setPaused(true));const before=structuredClone(st.getState());
  for(let i=0;i<80;i++){st.dispatch(tickTime(1));w.tick(50);}expect(st.getState()).toEqual(before);refused(st,{type:'produce',id:'mill'});
  st.dispatch(setPaused(false));w.tick(50);expect(work(st).progress.mill).toBe(0);st.dispatch(tickTime(1));w.tick(50);expect(work(st).progress.mill).toBe(1);
 });
 it('requires maker arrival and taught instructions even for automated production',()=>{
  const state=fixture('farmmill',placedMill(),{x:7,y:14,dir:'up'});state.time.totalGameMinutes++;
  const absent=structuredClone(state);absent.oasisJourney.farmWorkshops.makers.mill={...FARM_WORKSHOPS_MAKER_STATIONS.mill.home};refused(make(absent),{type:'produce',id:'mill'});
  for(const id of FARM_WORKSHOPS_TALK_WORDS){const s=structuredClone(state);delete s.opening.words[id];refused(make(s),{type:'produce',id:'mill'});}refused(make(state),{type:'produce',id:'joinery'});
 });
 it('attaches old untimed production and rebases older imported clocks without progressing or consuming stock',()=>{
  const s=placedMill();delete s.productionMinute;delete s.makers;const loaded=validateFarmWorkshops(s);expect(loaded.productionMinute).toEqual({mill:null,joinery:null});expect(loaded.makers.mill).toEqual(FARM_WORKSHOPS_MAKER_STATIONS.mill.home);
  loaded.makers.mill={...FARM_WORKSHOPS_MAKER_STATIONS.mill.site};const st=make(fixture('farmmill',loaded,{x:7,y:14,dir:'up'}));call(st,{type:'produce',id:'mill'});expect(work(st).productionMinute.mill).toBe(360);expect(work(st).progress.mill).toBe(0);
  const newer=structuredClone(st.getState());newer.oasisJourney.farmWorkshops.productionMinute.mill=500;const restored=make(newer);call(restored,{type:'produce',id:'mill'});expect(work(restored).productionMinute.mill).toBe(360);expect(work(restored).progress.mill).toBe(0);expect(farmWorkshopsStock(work(restored),'mill').consumed).toBe(0);
  restored.dispatch(tickTime(1));call(restored,{type:'produce',id:'mill'});expect(work(restored).progress.mill).toBe(1);
 });
 it('restores partial production, refuses wrong collection/destination, delivers once and returns the miller home',()=>{
  let st=make(fixture('farmmill',placedMill(),{x:7,y:14,dir:'up'}));st.dispatch(tickTime(1));controller(st).tick(50);st=make(JSON.parse(JSON.stringify(st.getState())));
  for(let i=0;i<2;i++){st.dispatch(tickTime(1));controller(st).tick(50);}refused(at(st,'farmmill',{x:20,y:18,dir:'left'}),{type:'collect-output',...millOutput()});
  refused(st,{type:'collect-output',...millOutput(),output:'empty-seed-tray'});call(st,{type:'collect-output',...millOutput()});st=make(JSON.parse(JSON.stringify(st.getState())));expect(farmWorkshopsCargo(work(st)).item).toBe('flour-parcel');
  refused(at(st,'workshopseedstore',{x:24,y:11,dir:'up'}),{type:'deliver',...millOutput(),map:'workshopcourt'});
  st=at(st,'workshopcourt',{x:43,y:24,dir:'up'});call(st,{type:'deliver',...millOutput()});expect(work(st).phase).toBe('returning');refused(st,{type:'report',id:'mill'});refused(st,{type:'deliver',...millOutput()});
  st=at(st,'workshopcourt',{x:35,y:23,dir:'up'});call(st,{type:'report',id:'mill'});expect(work(st).phase).toBe('talking');run(st,'mill','home');expect(farmWorkshopsStock(work(st),'mill').atSource).toBe(1);
 });
 it('completes distinct joinery inputs, service, output and receiver without changing earlier records or learning',()=>{
  const s=freshFarmWorkshops();applyFarmWorkshopsEvent(s,{type:'skip',id:'mill'},true);agree(s);
  let st=make(fixture('farmjoinery',s,{x:7,y:6,dir:'up'}));const earlier=structuredClone(st.getState().oasisJourney),words=structuredClone(st.getState().opening.words),facts=structuredClone(st.getState().opening.facts);
  for(const type of ['reserve','collect-input'])call(st,{type,id:'joinery',input:'plank',quantity:2});expect(farmWorkshopsStock(work(st),'joinery').atSource).toBe(2);
  st=at(st,'farmjoinery',{x:7,y:14,dir:'up'});run(st,'joinery');call(st,{type:'place-input',id:'joinery',input:'plank',quantity:2});for(let i=0;i<3;i++){st.dispatch(tickTime(1));controller(st).tick(50);}
  call(st,{type:'collect-output',id:'joinery',output:'empty-seed-tray',quantity:1});st=at(st,'workshopseedstore',{x:24,y:11,dir:'up'});call(st,{type:'deliver',id:'joinery',output:'empty-seed-tray',quantity:1});expect(work(st).delivered).toEqual(['mill','joinery']);
  st=at(st,'workshopcourt',{x:35,y:23,dir:'up'});call(st,{type:'report',id:'joinery'});run(st,'joinery','home');expect(work(st).reported).toBe(true);
  for(const [key,value]of Object.entries(earlier))if(key!=='farmWorkshops')expect(st.getState().oasisJourney[key]).toEqual(value);expect(st.getState().opening.words).toEqual(words);expect(st.getState().opening.facts).toEqual(facts);
 });
 it('keeps demo bypasses separate and requires actual nearby supported reading, returns, personal card and discovery',()=>{
  const state=fixture();state.demo={opening:structuredClone(state.opening)};const opening=structuredClone(state.opening);expect(canonicalFarmWorkshopsCommand(state,{type:'skip',id:'work'})).toBeNull();
  applyFarmWorkshopsEvent(state.oasisJourney.farmWorkshops,canonicalFarmWorkshopsCommand(state,{type:'skip',id:'work'},true),true);expect(state.opening).toEqual(opening);expect(state.oasisJourney.farmWorkshops.attempts).toEqual([]);
  let st=make(fixture('apprenticehome',state.oasisJourney.farmWorkshops,{x:8,y:11,dir:'up'}));
  for(const r of FARM_WORKSHOPS_READING){refused(st,{type:'reading',id:r.id,selected:r.answer});r.models.forEach(line=>call(st,{type:'reading-model',id:r.id,line}));call(st,{type:'reading',id:r.id,selected:r.answer});}
  expect(work(st).readings).toHaveLength(4);refused(st,{type:'personal',id:'joinery'});st=at(st,'apprenticehome',{x:23,y:11,dir:'up'});call(st,{type:'personal',id:'joinery'});expect(work(st).personal).toBe('joinery');
  refused(st,{type:'discover',map:'millroute'});st=at(st,'millroute',{x:22,y:25,dir:'up'});call(st,{type:'discover'});expect(work(st).discovery).toBe(true);
  st=at(st,'farmmill',{x:14,y:13,dir:'up'});call(st,{type:'return',id:'miller'});expect(work(st).returns).toEqual(['miller']);refused(st,{type:'return',id:'joiner'});
 });
 it('rejects malformed maker and clock imports, stripping unknown evidence fields',()=>{
  for(const edit of [s=>s.productionMinute={mill:null},s=>s.productionMinute.mill=-1,s=>s.productionMinute.mill=360,s=>s.makers.mill.x=NaN,s=>s.makers.joinery={map:'farmmill',x:14,y:12,dir:'left'}]){const s=freshFarmWorkshops();edit(s);expect(()=>validateFarmWorkshops(s)).toThrow();}
  const s=placedMill();s.rawText='private';s.productionMinute.mill=360.1;expect(()=>validateFarmWorkshops(s)).toThrow();s.productionMinute.mill=360;expect(validateFarmWorkshops(s).rawText).toBeUndefined();expect(farmWorkshopsCargo()).toBeNull();
 });
});
