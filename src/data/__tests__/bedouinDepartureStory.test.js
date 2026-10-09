import {describe,it,expect} from 'vitest';
import {exerciseDepartureStory} from '../../../scripts/bedouin-departure-story-exercise.mjs';
import {freshBedouinDeparture,validateBedouinDeparture,bedouinDepartureConversation,bedouinDepartureTurn,applyBedouinDepartureEvent} from '../oasis/bedouinDeparture.js';
import {canonicalBedouinDepartureCommand} from '../oasis/bedouinDepartureCommands.js';
import {BEDOUIN_DEPARTURE_DISTRICT,BEDOUIN_DEPARTURE_STUDIES,BEDOUIN_DEPARTURE_WORDS} from '../oasis/bedouinDepartureCurriculum.js';
import {BEDOUIN_DEPARTURE_LINES} from '../oasis/bedouinDepartureLines.js';
import {projectBedouinDepartureStoryMap} from '../oasis/bedouinDepartureProjection.js';
import {departureConstruction} from '../../../scripts/bedouin-departure-construction.mjs';
import {NATIVE_WORDS} from '../oasis/roadCurriculum.js';
import {WORDS} from '../../../experiments/five/shared/data.js';
const OPENING_WORDS={...WORDS,...NATIVE_WORDS};
const words=Object.fromEntries(Object.keys(OPENING_WORDS).map(id=>[id,{taughtAt:1,primary:'read',modalities:{read:{taughtAt:1},listen:{taughtAt:1}}}]));
const prior=(profile='reader',last='valley')=>({opening:{profile,words:structuredClone(words),facts:{campStarsPassed:true},trialHistory:[{id:'earlier-trial'}],map:'watchground',position:{x:33,y:28,dir:'up'}},oasisJourney:{campaign:{pages:['oasis_village','ancient_library','desert_marketplace','farmland']},campStars:{reported:true,work:{reported:true,observations:last==='valley'?['hill','slope','valley']:['valley','slope','hill']}}},time:{isPaused:false},settings:{reducedMotion:false}});
const dispatch=(state,e)=>{const c=canonicalBedouinDepartureCommand(state,e);return c&&applyBedouinDepartureEvent(state.oasisJourney.campDeparture,c);};
describe('Unregistered Departure changed-plan conversation and remembered consequences',()=>{
 for(const profile of ['reader','letters','beginner'])for(const order of ['blue','green'])it(profile+' '+order+' executes shared loading and a revised council report without changing earlier learning',()=>{
  const result=exerciseDepartureStory(prior(profile),order),s=result.state.oasisJourney.campDeparture;
  expect(s.phase).toBe('reported');expect(s.departureTime).toBe('evening');expect(s.lastLandmark).toBe('valley');expect(s.attempts.filter(a=>a.correct)).toHaveLength(26);expect(s.attempts.filter(a=>!a.correct)).toHaveLength(2);expect(s.repetitions).toBe(3);expect(s.readings).toHaveLength(5);expect(s.returns).toHaveLength(6);expect(result.restores).toHaveLength(24);
  expect(validateBedouinDeparture(s)).toEqual(s);if(profile==='beginner')expect(s.attempts.every(a=>a.mode==='selected')).toBe(true);else expect(s.attempts.filter(a=>a.mode==='written')).toHaveLength(2);
  expect(result.state.opening.trialHistory).toEqual(prior(profile).opening.trialHistory);expect(result.state.oasisJourney.campaign.pages).toHaveLength(4);
 });
 it('derives the remembered landmark from the actual earlier route, ignoring a normal payload',()=>{
  const result=exerciseDepartureStory(prior('reader','hill'),'green');expect(result.state.oasisJourney.campDeparture.lastLandmark).toBe('hill');
  const s=prior();s.oasisJourney.campDeparture=freshBedouinDeparture();s.opening.map='departurecircle';s.opening.position={x:33,y:28,dir:'right'};
  expect(dispatch(s,{type:'start',order:'blue',lastLandmark:'hill'})).toBe(true);expect(s.oasisJourney.campDeparture.lastLandmark).toBe('valley');
 });
 it('keeps demo practice and attempts empty during the same authored source story',()=>{
  const s=exerciseDepartureStory(prior(),'blue',{demo:true}).state.oasisJourney.campDeparture;expect(s.phase).toBe('reported');expect(s.attempts).toEqual([]);expect(s.practised).toEqual([]);expect(validateBedouinDeparture(s,{demo:true})).toEqual(s);
 });
 it('rejects unplayed prompt/reply models, stale callbacks and distant conversation payloads',()=>{
  const s=prior();s.oasisJourney.campDeparture=freshBedouinDeparture();s.opening.map='departurecircle';s.opening.position={x:33,y:28,dir:'right'};dispatch(s,{type:'start',order:'blue'});
  for(const id of Object.keys(BEDOUIN_DEPARTURE_WORDS))s.opening.words[id]=structuredClone(words.rihla);
  const story=s.oasisJourney.campDeparture,c=bedouinDepartureConversation(story),t=bedouinDepartureTurn(story),ctx={id:c.id,turn:0,revision:1};
  expect(dispatch(s,{type:'answer',...ctx,mode:'selected',selected:t.answer,token:'early',at:1})).toBe(false);
  expect(dispatch(s,{type:'hear',...ctx,revision:0})).toBe(null);expect(dispatch(s,{type:'hear',...ctx})).toBe(true);
  expect(dispatch(s,{type:'model',...ctx,line:t.answer})).toBe(true);expect(dispatch(s,{type:'answer',...ctx,mode:'selected',selected:t.answer,token:'one-model',at:2})).toBe(false);
  s.opening.position.x=10;const before=structuredClone(story);expect(dispatch(s,{type:'model',...ctx,line:t.choices[1],map:'departurecircle',x:33,y:28})).toBe(null);expect(story).toEqual(before);
 });
 it('rejects contradictory time, work, promises and response histories atomically',()=>{
  const s=exerciseDepartureStory(prior(),'blue').state.oasisJourney.campDeparture;
  for(const mutate of [x=>x.departureTime='morning',x=>x.delayed=false,x=>x.councilReported=false,x=>x.work.loads.green='source',x=>x.lastLandmark='slope',x=>x.revision=2,x=>x.readings.push('unknown'),x=>x.attempts[0].variant='green-hill',x=>x.attempts.push({...x.attempts[0]}),x=>x.extra=true]){
   const corrupt=structuredClone(s);mutate(corrupt);const before=structuredClone(corrupt);expect(()=>validateBedouinDeparture(corrupt)).toThrow();expect(corrupt).toEqual(before);
  }
 });
 it('changes the council record and pictured time without shifting geometry or awarding a page',()=>{
  const result=exerciseDepartureStory(prior(),'green'),maps=departureConstruction().data.maps;
  for(const[label,stage]of [['plan-complete','agreed'],['store-complete','delayed'],['council-complete','reported']]){
   const s=result.snapshots.find(s=>s.label===label).story,map=projectBedouinDepartureStoryMap(maps.departurecircle,s,maps);
   expect(map.sprites.find(s=>s.objectId==='departure-shared-council').asset).toBe('camp-departure-council-frame-'+stage);expect(map.collision).toEqual(maps.departurecircle.collision);expect(map.supports).toEqual(maps.departurecircle.supports);
  }
  expect(result.state.oasisJourney.campaign.pages).toHaveLength(4);
 });
 it('keeps ten inspected definitions separate from twenty core and thirty-six purposeful regional study words',()=>{
  expect(Object.keys(BEDOUIN_DEPARTURE_WORDS)).toHaveLength(10);expect(BEDOUIN_DEPARTURE_DISTRICT.words).toHaveLength(20);expect(new Set(Object.values(BEDOUIN_DEPARTURE_STUDIES).flatMap(s=>s.words)).size).toBe(36);
  for(const id of BEDOUIN_DEPARTURE_DISTRICT.words)expect(BEDOUIN_DEPARTURE_WORDS[id]||OPENING_WORDS[id]).toBeTruthy();
  for(const line of Object.values(BEDOUIN_DEPARTURE_LINES))expect(line.review).toBe('pending-native-review');
 });
});
