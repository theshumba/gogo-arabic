import {describe,it,expect} from 'vitest';
import {configureStore} from '@reduxjs/toolkit';
import openingReducer,{startOpeningTrial,answerOpeningTrial} from '../../store/slices/openingSlice.js';
import {ANIMAL_CARE_DISTRICT} from '../oasis/animalCareCurriculum.js';
import {NATIVE_TRIALS,NATIVE_TRIAL_MOMENTS} from '../oasis/districtTrials.js';
import journeyReducer,{animalCareCommand} from '../../store/slices/oasisJourneySlice.js';
import {freshOpeningLearning,applyOpeningAnswer} from '../opening/learning.js';
import {freshOasisJourney,validateOasisJourney} from '../oasis/journey.js';
import {ANIMAL_CARE_TALK_WORDS,ANIMAL_CARE_READING,ANIMAL_CARE_LINES,ANIMAL_CARE_INSPECTIONS,freshAnimalCare,applyAnimalCareEvent,animalCareTurn,validateAnimalCare} from '../oasis/animalCare.js';
import {animalCareKeeperAt,animalCareKeeperPositions,animalCareKeeperGoal} from '../oasis/animalCareWork.js';
import {canonicalAnimalCareCommand} from '../oasis/animalCareCommands.js';
import {ANIMAL_CARE_IDS,ANIMAL_CARE_WORKER_STATIONS,ANIMAL_CARE_SPACES} from '../oasis/animalCarePlaces.js';
import {nativeSpaceBlocked} from '../oasis/nativePlaceTools.js';
import {getOpeningMap,openingBlocked} from '../opening/placements.js';
import {AnimalCareWorkers} from '../../game/systems/AnimalCareWorkers.js';
import {NativeGridWalker} from '../../game/systems/NativeGridWalker.js';

const fixture=(map='keepersyard',s=freshAnimalCare(),position={x:34,y:23,dir:'up'})=>{
 const opening=freshOpeningLearning();Object.assign(opening,{map,position});opening.facts.orchardPassed=true;
 opening.words=Object.fromEntries([...new Set([...ANIMAL_CARE_TALK_WORDS,...ANIMAL_CARE_READING.flatMap(r=>r.words),'muslah'])].map(id=>[id,{taughtAt:1}]));
 const oasisJourney=freshOasisJourney();oasisJourney.animalCare=s;oasisJourney.campaign.pages=['desert_marketplace'];oasisJourney.campaign.met=['desert_marketplace'];
 return {opening,oasisJourney};
};
const store=state=>configureStore({reducer:{opening:openingReducer,oasisJourney:journeyReducer},preloadedState:structuredClone(state)});
const observed=()=>{const s=freshAnimalCare();applyAnimalCareEvent(s,{type:'start'});for(const i of ANIMAL_CARE_INSPECTIONS)applyAnimalCareEvent(s,{type:'inspect',...i});return s;};
let token=0;
const agree=s=>{for(let i=0;i<7;i++){
 const t=animalCareTurn(s),id=s.reports.length?'gate':'water';applyAnimalCareEvent(s,{type:'hear',id,turn:i});
 t.choices.forEach(id=>applyAnimalCareEvent(s,{type:'model',id}));if(t.repeat)applyAnimalCareEvent(s,{type:'replay'});
 applyAnimalCareEvent(s,{type:'answer',id,turn:i,selected:t.answer,mode:'selected',token:'command:'+ ++token,at:1});
 }return s;};
const controller=st=>new AnimalCareWorkers(()=>st.getState(),()=>({map:st.getState().opening.map,walker:new NativeGridWalker(st.getState().opening.position,()=>false)}),event=>st.dispatch(animalCareCommand(event)));
const run=(st,id,station,record=[])=>{
 const workers=controller(st);
 for(let i=0;i<2000&&!animalCareKeeperAt(st.getState().oasisJourney.animalCare,id,station);i++){
  workers.tick(50);const s=st.getState().oasisJourney.animalCare,p=animalCareKeeperPositions(s)[id];record.push({...p});expect(validateAnimalCare(s)).toEqual(s);
  const reserved=new Set();for(const [caseId,w]of workers.walkers){const map=workers.maps.get(caseId);for(const point of [w.position,w.motion?.to].filter(Boolean)){const key=map+':'+point.x+','+point.y;expect(reserved.has(key)).toBe(false);reserved.add(key);const player=st.getState().opening;expect(player.map===map&&player.position.x===point.x&&player.position.y===point.y).toBe(false);}expect(openingBlocked(getOpeningMap(map),w.position.x,w.position.y,false)).toBe(false);if(w.motion)expect(openingBlocked(getOpeningMap(map),w.motion.to.x,w.motion.to.y,false)).toBe(false);}
 }
 expect(animalCareKeeperAt(st.getState().oasisJourney.animalCare,id,station),id+' arrived '+station).toBe(true);
 return workers;
};
describe('Animal-care physical command and keeper movement boundary',()=>{
 it('uses the same floor/object/door collision for saved positions and compiled scenes',()=>{
  for(const [id,space]of Object.entries(ANIMAL_CARE_SPACES)){const map=getOpeningMap(id);for(let y=0;y<space.h;y++)for(let x=0;x<space.w;x++)expect(nativeSpaceBlocked(space,x,y),id+':'+x+','+y).toBe(openingBlocked(map,x,y,false));}
 });
 it('requires the real Orchard pass, third page and nearby keeper or plan',()=>{
  for(const edit of [s=>delete s.opening.facts.orchardPassed,s=>s.oasisJourney.campaign.pages=[],s=>s.opening.map='animalstable',s=>s.opening.position={x:60,y:30,dir:'left'}]){const s=fixture();edit(s);const st=store(s);st.dispatch(animalCareCommand({type:'start',map:'keepersyard'}));expect(st.getState().oasisJourney.animalCare.phase).toBe('idle');}
  const st=store(fixture());st.dispatch(animalCareCommand({type:'start'}));expect(st.getState().oasisJourney.animalCare.phase).toBe('observing');
 });
 it('uses the actual observation object and refuses forged room or remote inspection',()=>{
  const s=freshAnimalCare();applyAnimalCareEvent(s,{type:'start'});
  for(const [map,position]of [['animalstable',{x:14,y:18,dir:'up'}],['pastureroute',{x:7,y:30,dir:'right'}]]){const st=store(fixture(map,s,position));st.dispatch(animalCareCommand({type:'inspect',id:'sheep-trough',map:'pastureroute'}));expect(st.getState().oasisJourney.animalCare.inspected).toEqual([]);}
  const st=store(fixture('pastureroute',s,{x:32,y:24,dir:'up'}));st.dispatch(animalCareCommand({type:'inspect',id:'sheep-trough',map:'animalstable'}));expect(st.getState().oasisJourney.animalCare.inspected).toEqual(['sheep-trough']);
 });
 it('requires all taught alternatives and stores only canonical familiar writing',()=>{
  for(const id of ANIMAL_CARE_TALK_WORDS){const s=fixture('keepersyard',observed());delete s.opening.words[id];const st=store(s);st.dispatch(animalCareCommand({type:'hear',id:'water',turn:0}));expect(st.getState().oasisJourney.animalCare.heard).toBe(false);}
  const s=observed();applyAnimalCareEvent(s,{type:'hear',id:'water',turn:0});for(const id of ['acWaterLow','acDoorBroken'])applyAnimalCareEvent(s,{type:'model',id});
  const st=store(fixture('keepersyard',s));st.dispatch(animalCareCommand({type:'answer',id:'water',turn:0,mode:'written',text:ANIMAL_CARE_LINES.acWaterLow.ar,selected:'acDoorBroken',token:'canonical',at:1}));
  expect(st.getState().oasisJourney.animalCare.turn).toBe(1);expect(st.getState().oasisJourney.animalCare.attempts[0].selected).toBe('acWaterLow');expect(JSON.stringify(st.getState())).not.toContain(ANIMAL_CARE_LINES.acWaterLow.ar);
 });
 it('walks water keeper from pasture through yard and feed door, then carries one jar back to the trough',()=>{
  const st=store(fixture('animalfeedstore',agree(observed()),{x:11,y:10,dir:'right'})),positions=[];
  st.dispatch(animalCareCommand({type:'collect',id:'water',supply:'water-jar'}));expect(st.getState().oasisJourney.animalCare.collected).toEqual([]);
  run(st,'water','source',positions);expect(new Set(positions.map(p=>p.map))).toEqual(new Set(['pastureroute','keepersyard','animalfeedstore']));
  st.dispatch(animalCareCommand({type:'collect',id:'water',map:'pastureroute',supply:'water-jar'}));expect(st.getState().oasisJourney.animalCare.collected).toEqual(['water']);
  const state=st.getState();const atSource=getOpeningMap('animalfeedstore',{},null,undefined,state.oasisJourney);expect(atSource.sprites.filter(p=>p.carrierId)).toHaveLength(1);expect(getOpeningMap('pastureroute',{},null,undefined,state.oasisJourney).people.some(p=>p.id==='sumayyaherder')).toBe(false);
  const next=structuredClone(state);next.opening.map='pastureroute';next.opening.position={x:32,y:24,dir:'up'};const there=store(next);there.dispatch(animalCareCommand({type:'work',id:'water',supply:'water-jar'}));expect(there.getState().oasisJourney.animalCare.worked).toEqual([]);
  const carrying=[];run(there,'water','site',carrying);expect(new Set(carrying.map(p=>p.map))).toEqual(new Set(['animalfeedstore','keepersyard','pastureroute']));
  there.dispatch(animalCareCommand({type:'work',id:'water',supply:'repair-kit'}));expect(there.getState().oasisJourney.animalCare.worked).toEqual([]);
  there.dispatch(animalCareCommand({type:'work',id:'water',supply:'water-jar'}));there.dispatch(animalCareCommand({type:'work',id:'water',supply:'water-jar'}));expect(there.getState().oasisJourney.animalCare.worked).toEqual(['water']);expect(getOpeningMap('pastureroute',{},null,undefined,there.getState().oasisJourney).sprites.some(p=>p.carrierId)).toBe(false);
 });
 it('walks repairer through real portals with the kit, restores mid-route and returns home after checked report',()=>{
  const s=agree(observed());applyAnimalCareEvent(s,{type:'collect',id:'water',map:'animalfeedstore',supply:'water-jar'});applyAnimalCareEvent(s,{type:'work',id:'water',map:'pastureroute',supply:'water-jar'});applyAnimalCareEvent(s,{type:'verify',id:'water',map:'pastureroute',condition:'acWaterPresent'});applyAnimalCareEvent(s,{type:'report',id:'water',map:'keepersyard'});agree(s);
  const st=store(fixture('animalcareroom',s,{x:11,y:10,dir:'right'}));st.dispatch(animalCareCommand({type:'collect',id:'gate',supply:'repair-kit'}));expect(st.getState().oasisJourney.animalCare.phase).toBe('working');
  const w=controller(st);for(let i=0;i<100;i++)w.tick(50);const partial=JSON.parse(JSON.stringify(st.getState()));expect(validateOasisJourney(partial.oasisJourney)).toEqual(partial.oasisJourney);
  const restored=store(partial),positions=[];run(restored,'gate','site',positions);expect(positions.some(p=>p.map==='keepersyard')).toBe(true);expect(positions.some(p=>p.map==='animalstable')).toBe(true);
  const physical=structuredClone(restored.getState());physical.opening.map='animalstable';physical.opening.position={x:13,y:18,dir:'right'};const site=store(physical);
  site.dispatch(animalCareCommand({type:'work',id:'gate',supply:'repair-kit'}));expect(site.getState().oasisJourney.animalCare.phase).toBe('checking');
  const atGate=structuredClone(site.getState());atGate.opening.position={x:10,y:17,dir:'up'};const checked=store(atGate);checked.dispatch(animalCareCommand({type:'verify',id:'gate',condition:'acDoorBroken'}));expect(checked.getState().oasisJourney.animalCare.verified).toEqual(['water']);checked.dispatch(animalCareCommand({type:'verify',id:'gate',condition:'acDoorRepaired'}));
  const atYard=structuredClone(checked.getState());atYard.opening.map='keepersyard';atYard.opening.position={x:34,y:23,dir:'up'};const reported=store(atYard);reported.dispatch(animalCareCommand({type:'report',id:'gate'}));expect(reported.getState().oasisJourney.animalCare.reported).toBe(true);run(reported,'gate','home');expect(animalCareKeeperGoal(reported.getState().oasisJourney.animalCare,'gate')).toEqual(ANIMAL_CARE_WORKER_STATIONS.gate.home);
 });
 it('refuses teleport steps, wrong portals, walls, residents and player squares',()=>{
  const st=store(fixture('pastureroute',agree(observed()),{x:37,y:24,dir:'up'}));const before=st.getState().oasisJourney.animalCare;
  for(const e of [{type:'keeper-step',map:'pastureroute',x:12,y:10,dir:'left'},{type:'keeper-warp',map:'animalfeedstore',x:14,y:13,dir:'up'},{type:'keeper-step',map:'pastureroute',x:36,y:23,dir:'left'},{type:'keeper-step',map:'pastureroute',x:37,y:24,dir:'down'},{type:'keeper-step',map:'pastureroute',x:37.1,y:23,dir:'left'}])st.dispatch(animalCareCommand({...e,id:'water'}));
  expect(st.getState().oasisJourney.animalCare).toEqual(before);
  const invalid=structuredClone(before);invalid.keepers.water={map:'pastureroute',x:33,y:21,dir:'up'};expect(()=>validateAnimalCare(invalid)).toThrow('keeper');invalid.keepers.water={map:'animalstable',x:14,y:18,dir:'up'};expect(()=>validateAnimalCare(invalid)).toThrow('keeper');
 });
 it('reserves current and next worker squares against the player and another keeper',()=>{
  const state=fixture('animalcareroom',agree(observed()),{x:12,y:11,dir:'up'}),st=store(state),w=controller(st);const player=new NativeGridWalker({x:12,y:11,dir:'up'},()=>false);player.step('up');
  w.player=()=>({map:'animalcareroom',walker:player});expect(w.blocked('water','animalcareroom',12,10)).toBe(true);expect(w.blocked('water','animalcareroom',12,11)).toBe(true);
  for(let i=0;i<50;i++)w.tick(50);const moving=w.walkers.get('water');if(moving.motion)expect(w.occupied(w.maps.get('water'),moving.motion.to.x,moving.motion.to.y)).toBe(true);
 });
 it('defaults older keeper leaves without changing prior journeys or learning evidence',()=>{
  const s=agree(observed());delete s.keepers;const loaded=validateAnimalCare(s);expect(loaded.keepers.water).toEqual(ANIMAL_CARE_WORKER_STATIONS.water.source);
  const st=store(fixture()),before=structuredClone(st.getState().opening);st.dispatch(animalCareCommand({type:'skip',id:'work'}));expect(st.getState().opening).toEqual(before);expect(st.getState().oasisJourney.animalCare.phase).toBe('idle');
  const demo=fixture();demo.demo={opening:structuredClone(demo.opening)};const e=canonicalAnimalCareCommand(demo,{type:'skip',id:'work'},true);applyAnimalCareEvent(demo.oasisJourney.animalCare,e,true);expect(demo.oasisJourney.animalCare.reported).toBe(true);expect(demo.oasisJourney.animalCare.attempts).toEqual([]);expect(demo.opening).toEqual(before);
 });
 it('requires checked reports and four real supported studies before normal readiness without word strength',()=>{
  const s=freshAnimalCare();applyAnimalCareEvent(s,{type:'skip',id:'work'},true);const st=store(fixture('keeperhome',s,{x:8,y:11,dir:'up'})),words=structuredClone(st.getState().opening.words);
  for(const r of ANIMAL_CARE_READING){st.dispatch(animalCareCommand({type:'reading',id:r.id,selected:r.answer}));expect(st.getState().oasisJourney.animalCare.readings.includes(r.id)).toBe(false);for(const line of r.models)st.dispatch(animalCareCommand({type:'reading-model',id:r.id,line}));st.dispatch(animalCareCommand({type:'reading',id:r.id,selected:r.answer}));}
  expect(st.getState().opening.facts.animalCareReady).toBe(true);expect(st.getState().opening.words).toEqual(words);
 });
 it('retains delayed independent recall, 97 percent, practised modality, perfect answers and calm restore',()=>{
  const at=1700000000000,o=freshOpeningLearning();o.profile='reader';o.facts={delivered:true,orchardPassed:true,animalCareReady:true};
  for(const id of ANIMAL_CARE_DISTRICT.words)o.words[id]={heardAt:at,taughtAt:at,primary:'read',modalities:{read:{taughtAt:at,assisted:0,independent:0,dueAt:at+120000}}};
  const event={district:'animalCare',words:ANIMAL_CARE_DISTRICT.words,token:'animal-trial',at:at+120000,calm:true};expect(openingReducer(structuredClone(o),startOpeningTrial(event)).trial).toBeNull();
  for(const id of ANIMAL_CARE_DISTRICT.words)applyOpeningAnswer(o,{id,correct:true,modality:'read',at:at+120000,token:'animal-recall:'+id});
  for(const fact of ['orchardPassed','animalCareReady']){const missing=structuredClone(o);delete missing.facts[fact];expect(openingReducer(missing,startOpeningTrial(event)).trial).toBeNull();}
  const untaught=structuredClone(o);delete untaught.words.raai;expect(openingReducer(untaught,startOpeningTrial(event)).trial).toBeNull();
  let next=openingReducer(o,startOpeningTrial(event));expect(next.trial.deadline).toBeNull();for(const [i,id]of ANIMAL_CARE_DISTRICT.words.entries()){if(i===8)next=JSON.parse(JSON.stringify(next));next=openingReducer(next,answerOpeningTrial({id,correct:true,token:'animal-answer:'+i,at:at+121000}));}expect(next.facts.animalCarePassed).toBe(true);
  const failed=openingReducer(o,startOpeningTrial({...event,token:'failed'}));expect(openingReducer(failed,answerOpeningTrial({id:ANIMAL_CARE_DISTRICT.words[0],correct:false,token:'miss',at:at+121000})).facts.animalCarePassed).toBeUndefined();expect(NATIVE_TRIALS.animalCare.strong).toBe(.97);expect(NATIVE_TRIAL_MOMENTS.animalCare).toMatchObject({map:'keepersyard',activity:'animal-care-plan',trial:true});
 });
 it('opens the separate eastern Orchard branch after the pass and third page with a safe off-portal return',()=>{
  const road=getOpeningMap('fruitpath').interactions.find(i=>i.id==='animal-care-arrival-path');expect(road.requires).toEqual(['orchardPassed']);expect(road.requiresMasterPage).toBe('desert_marketplace');expect(road.warp).toEqual({to:'keepersyard',x:7,y:30,dir:'right'});
  expect(openingBlocked(getOpeningMap('keepersyard'),7,30)).toBe(false);const back=getOpeningMap('keepersyard').interactions.find(i=>i.id==='animal-care-orchard-return');expect(back.warp).toEqual({to:'fruitpath',x:68,y:36,dir:'left'});expect(openingBlocked(getOpeningMap('fruitpath'),68,36)).toBe(false);expect([back.warp.x,back.warp.y]).not.toEqual([road.x,road.y]);
 });

});
