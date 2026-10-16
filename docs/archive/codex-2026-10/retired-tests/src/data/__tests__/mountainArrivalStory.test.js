import {describe,it,expect} from 'vitest';
import {NATIVE_WORDS} from '../oasis/roadCurriculum.js';
import {exerciseMountainArrivalStory} from '../../../scripts/mountain-arrival-story-exercise.mjs';
import {freshMountainArrival,validateMountainArrival,applyMountainArrivalEvent,mountainArrivalConversation,mountainArrivalTurn,MOUNTAIN_ARRIVAL_LINES} from '../oasis/mountainArrival.js';
import {canonicalMountainArrivalCommand} from '../oasis/mountainArrivalCommands.js';
import {MOUNTAIN_ARRIVAL_WORDS,MOUNTAIN_ARRIVAL_DISTRICT,MOUNTAIN_ARRIVAL_REGIONAL_WORDS} from '../oasis/mountainArrivalCurriculum.js';
import {MOUNTAIN_ARRIVAL_ART} from '../oasis/mountainArrivalPlaces.js';
import {mountainArrivalConstruction} from '../../../scripts/mountain-arrival-construction.mjs';
import {projectMountainArrivalStoryMap} from '../oasis/mountainArrivalProjection.js';
const prior=(profile='reader')=>({opening:{profile,words:Object.fromEntries(Object.keys(NATIVE_WORDS).filter(id=>!MOUNTAIN_ARRIVAL_WORDS[id]).map(id=>[id,{taughtAt:1,primary:profile==='beginner'?'listen':'read',modalities:{read:{taughtAt:1},listen:{taughtAt:1}}}])),facts:{campMasterPassed:true},letters:{old:true},trialHistory:[{id:'earlier-trial'}],map:'mountainroad',position:{x:57,y:27,dir:'right'}},oasisJourney:{campaign:{pages:['oasis_village','ancient_library','desert_marketplace','farmland','bedouin_camp']},campDeparture:{reported:true,work:{reported:true}}},time:{isPaused:false},settings:{reducedMotion:false}});
const initial=()=>{const state=prior();state.oasisJourney.mountainArrival=freshMountainArrival();state.opening.map='ridgeentry';state.opening.position={x:29,y:28,dir:'right'};return state;};
const dispatch=(state,e,demo=false)=>{const c=canonicalMountainArrivalCommand(state,e,demo);return c&&applyMountainArrivalEvent(state.oasisJourney.mountainArrival,c,{demo});};
describe('Mountain Arrival bounded source conversation, need and future plan',()=>{
 for(const profile of ['reader','letters','beginner'])for(const situation of ['heat','cold'])it(profile+' '+situation+' clarifies a need, escorts, compares weather and reports without changing earlier learning',()=>{
  const result=exerciseMountainArrivalStory(prior(profile),situation),s=result.state.oasisJourney.mountainArrival;
  expect(s.phase).toBe('reported');expect(s.destination).toBe(situation==='heat'?'shade':'inside');expect(s.weather).toBe(situation==='heat'?'wind':'fog');expect(s.work.reported).toBe(true);
  expect(s.attempts.filter(a=>a.correct)).toHaveLength(26);expect(s.attempts.filter(a=>!a.correct)).toHaveLength(2);expect(s.repetitions).toBe(3);expect(s.readings).toHaveLength(4);expect(s.returns).toHaveLength(6);
  expect(s.rested&&s.discovery).toBe(true);expect(s.personal).toBe('companionship');expect(result.restores).toContain('escort');expect(result.restores).toContain('returning');expect(validateMountainArrival(s)).toEqual(s);
  expect(s.attempts.filter(a=>a.mode==='written')).toHaveLength(profile==='beginner'?0:2);expect(s.attempts.every(a=>!Object.hasOwn(a,'text')&&!Object.hasOwn(a,'spoken'))).toBe(true);
  expect(result.state.opening.trialHistory).toEqual(prior(profile).opening.trialHistory);expect(result.state.oasisJourney.campaign.pages).toHaveLength(5);
 });
 it('keeps a source demo exchange separate from normal opening records and practice evidence',()=>{
  const p=prior(),result=exerciseMountainArrivalStory(p,'cold',{demo:true}),s=result.state.oasisJourney.mountainArrival;
  expect(s.phase).toBe('reported');expect(s.attempts).toEqual([]);expect(s.practised).toEqual([]);expect(result.state.opening).toEqual(p.opening);expect(validateMountainArrival(s,{demo:true})).toEqual(s);
 });
 it('requires only the taught words of the current exchange and rejects premature/stale/distant responses',()=>{
  const state=initial();expect(dispatch(state,{type:'start',situation:'heat'})).toBe(true);
  const s=state.oasisJourney.mountainArrival,c=mountainArrivalConversation(s),t=mountainArrivalTurn(s),ctx={id:c.id,turn:0,revision:1};
  expect(dispatch(state,{type:'hear',...ctx})).toBe(null);
  for(const id of c.words)state.opening.words[id]={taughtAt:1,primary:'read',modalities:{read:{taughtAt:1}}};
  expect(state.opening.words.katif).toBeUndefined();expect(dispatch(state,{type:'answer',...ctx,mode:'selected',selected:t.answer,token:'early',at:1})).toBe(false);
  expect(dispatch(state,{type:'hear',...ctx})).toBe(true);expect(dispatch(state,{type:'model',...ctx,line:t.answer})).toBe(true);expect(dispatch(state,{type:'answer',...ctx,mode:'selected',selected:t.answer,token:'one-model',at:2})).toBe(false);
  const before=structuredClone(s);state.opening.map='ridgesquare';state.opening.position={x:33,y:29,dir:'right'};
  expect(dispatch(state,{type:'model',...ctx,line:t.choices[1],map:'ridgeentry',x:29,y:28})).toBe(null);expect(s).toEqual(before);
  state.opening.map='ridgeentry';state.opening.position={x:29,y:28,dir:'right'};expect(dispatch(state,{type:'hear',...ctx,revision:99})).toBe(null);expect(dispatch(state,{type:'confirm-plan'})).toBe(null);
 });
 it('rejects fake destinations, work, stage flags, future attempts and raw spoken claims atomically',()=>{
  const s=exerciseMountainArrivalStory(prior(),'heat').state.oasisJourney.mountainArrival;
  for(const change of [s=>s.weather='fog',s=>s.destination='inside',s=>s.requested=false,s=>s.work.accounted=false,s=>s.revision=2,s=>s.readings.push('unknown'),s=>s.attempts[0].variant='cold',s=>s.attempts[0].mode='spoken',s=>s.attempts.push({...s.attempts[0]}),s=>s.extra='text']){const v=structuredClone(s);change(v);const before=structuredClone(v);expect(()=>validateMountainArrival(v)).toThrow();expect(v).toEqual(before);}
  const v=structuredClone(s);v.attempts[0].text='raw reply';expect(validateMountainArrival(v).attempts[0]).not.toHaveProperty('text');
  for(const change of [s=>s.destination='shade',s=>s.observed=true,s=>s.revision=1,s=>s.work.phase='reported']){const v=freshMountainArrival();change(v);expect(()=>validateMountainArrival(v)).toThrow();}
 });
 it('changes weather and the remembered place without moving supports, portals or collision',()=>{
  const maps=mountainArrivalConstruction().data.maps;
  for(const situation of ['heat','cold']){
   const result=exerciseMountainArrivalStory(prior(),situation),s=result.state.oasisJourney.mountainArrival;
   for(const id of ['lowerlookout','ridgeguidehouse','ridgeentry']){const map=projectMountainArrivalStoryMap(maps[id],s,maps);expect(map.collision).toEqual(maps[id].collision);expect(map.supports).toEqual(maps[id].supports);expect(map.interactions.filter(p=>p.warp)).toEqual(maps[id].interactions.filter(p=>p.warp));}
   expect(projectMountainArrivalStoryMap(maps.lowerlookout,s,maps).sprites.find(p=>p.objectId==='ridge-lookout-weather-frame').asset).toBe('ridge-arrival-weather-'+s.weather);
   expect(projectMountainArrivalStoryMap(maps.ridgeentry,s,maps).sprites.find(p=>p.objectId==='ridge-entry-rest-card').asset).toBe('ridge-arrival-rest-'+(s.destination==='shade'?'shade':'room'));
  }
 });
 it('registers seventeen development definitions and keeps models explicitly awaiting review',()=>{
  expect(Object.keys(MOUNTAIN_ARRIVAL_WORDS)).toHaveLength(17);expect(MOUNTAIN_ARRIVAL_DISTRICT.words).toHaveLength(20);expect(new Set(MOUNTAIN_ARRIVAL_REGIONAL_WORDS).size).toBeGreaterThan(20);
  for(const[id,w]of Object.entries(MOUNTAIN_ARRIVAL_WORDS)){expect(NATIVE_WORDS[id]).toEqual(w);expect(w.review).toBe('pending-native-review');expect(w.source).toContain('content-draft.json');expect(MOUNTAIN_ARRIVAL_ART[w.icon]).toBeTruthy();}
  for(const id of MOUNTAIN_ARRIVAL_DISTRICT.words)expect(MOUNTAIN_ARRIVAL_WORDS[id]||NATIVE_WORDS[id]).toBeTruthy();
  for(const line of Object.values(MOUNTAIN_ARRIVAL_LINES))expect(line.review).toBe('pending-native-review');
 });
});
