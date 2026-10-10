import {describe,it,expect} from 'vitest';
import {createEmptyCard,State} from 'ts-fsrs';
import {NATIVE_WORDS} from '../roadCurriculum.js';
import {freshOpeningLearning,applyOpeningAnswer,wordModality} from '../../opening/learning.js';
import {MOUNTAIN_SCHOLAR_WORDS,MOUNTAIN_SCHOLAR_FACTS,MOUNTAIN_SCHOLAR_PREVIOUS_PAGES,MOUNTAIN_SCHOLAR_TRIAL,MOUNTAIN_SCHOLAR_DISTRICTS,MOUNTAIN_SCHOLAR_STUDIES} from '../mountainScholarCurriculum.js';
import {freshMountainScholar,validateMountainScholar,applyMountainScholarEvent,MOUNTAIN_SCHOLAR_RECAPS,mountainScholarPrerequisites} from '../mountainScholar.js';
import {canonicalMountainScholarCommand,canonicalMountainScholarRecapCommand,canonicalMountainScholarTrialStart,mountainScholarNearby} from '../mountainScholarCommands.js';
import {mountainScholarReadiness} from '../mountainScholarReadiness.js';
import {MOUNTAIN_SCHOLAR_SPACES,MOUNTAIN_SCHOLAR_MAP,MOUNTAIN_SCHOLAR_POSE,MOUNTAIN_SCHOLAR_PERSON,MOUNTAIN_SCHOLAR_ENTRY} from '../mountainScholarPlaces.js';
import {nativeSpaceBlocked} from '../nativePlaceTools.js';
import {MOUNTAIN_PASS_SPACES} from '../mountainPassPlaces.js';

const at=1700000000000;
export function scholarFixture(profile='reader'){
 const primary=profile==='beginner'?'listen':'read',record={taughtAt:at-120000,delayedRecallAt:at-30000,lastCorrect:true,card:{...createEmptyCard(new Date(at-120000)),reps:1,stability:10,state:State.Review,last_review:new Date(at-30000).toISOString()}};
 return {opening:{...freshOpeningLearning(),...structuredClone(MOUNTAIN_SCHOLAR_POSE),profile,facts:{delivered:true,...Object.fromEntries(MOUNTAIN_SCHOLAR_FACTS.map(f=>[f,true]))},words:Object.fromEntries(MOUNTAIN_SCHOLAR_WORDS.map(id=>[id,{taughtAt:at-120000,primary,modalities:{[primary]:structuredClone(record)}}]))},oasisJourney:{campaign:{met:[...MOUNTAIN_SCHOLAR_PREVIOUS_PAGES],pages:[...MOUNTAIN_SCHOLAR_PREVIOUS_PAGES],arrivals:['ancient_library','desert_marketplace','farmland']},mountainScholar:freshMountainScholar()},time:{isPaused:false}};
}
describe('Unregistered Mountain scholar source contracts',()=>{
 it('unites exactly the existing six district and regional study banks with the unchanged mastery rule',()=>{
  const expected=[...new Set(MOUNTAIN_SCHOLAR_DISTRICTS.flatMap(d=>d.words).concat(MOUNTAIN_SCHOLAR_STUDIES.flatMap(s=>Object.values(s).flatMap(v=>v.words))))];
  expect(MOUNTAIN_SCHOLAR_WORDS).toEqual(expected);expect(expected).toHaveLength(189);expect(expected.every(id=>NATIVE_WORDS[id])).toBe(true);
  expect(MOUNTAIN_SCHOLAR_TRIAL).toMatchObject({strong:.97,fact:'mountainMasterPassed',gate:'mountainPassPassed',requires:MOUNTAIN_SCHOLAR_FACTS});
  expect(MOUNTAIN_SCHOLAR_ENTRY.requiresMasterPages).toEqual(MOUNTAIN_SCHOLAR_PREVIOUS_PAGES);
 });
 for(const fact of MOUNTAIN_SCHOLAR_FACTS)it('refuses meeting, challenge and sixth page without '+fact,()=>{
  const r=scholarFixture();r.opening.facts.mountainMasterPassed=true;delete r.opening.facts[fact];
  expect(mountainScholarPrerequisites(r)).toBe(false);expect(mountainScholarReadiness(r,at).ready).toBe(false);
  for(const type of ['meet','page'])expect(canonicalMountainScholarCommand(r,{type,world:'mountain_village'})).toBeNull();
 });
 for(const page of MOUNTAIN_SCHOLAR_PREVIOUS_PAGES)it('requires earlier page '+page+' for the sixth page and trial',()=>{
  const r=scholarFixture();r.opening.facts.mountainMasterPassed=true;r.oasisJourney.campaign.pages=r.oasisJourney.campaign.pages.filter(id=>id!==page);
  expect(canonicalMountainScholarCommand(r,{type:'page',world:'mountain_village'})).toBeNull();expect(mountainScholarReadiness(r,at).ready).toBe(false);
 });
 it('requires the actual master fact for collection and strips caller-provided evidence',()=>{
  const r=scholarFixture(),before=structuredClone(r);expect(canonicalMountainScholarCommand(r,{type:'page',world:'mountain_village',passed:true})).toBeNull();expect(r).toEqual(before);
  r.opening.facts.mountainMasterPassed=true;expect(canonicalMountainScholarCommand(r,{type:'page',world:'mountain_village',pages:['royal_palace'],passed:true})).toEqual({type:'page',world:'mountain_village'});
 });
 it('rejects remote, occupied, malformed, paused and moving-target player positions',()=>{
  for(const mutate of [r=>r.opening.map='passlanding',r=>r.opening.position={x:1,y:1,dir:'up'},r=>r.opening.position={x:13,y:20,dir:'up'},r=>r.opening.position={x:14,y:19,dir:'up'},r=>r.opening.position.x=13.2,r=>r.time.isPaused=true]){const r=scholarFixture();mutate(r);expect(canonicalMountainScholarCommand(r,{type:'meet',world:'mountain_village'})).toBeNull();}
  expect(canonicalMountainScholarCommand(scholarFixture(),{type:'meet',world:'mountain_village'},false,{halted:true})).toBeNull();
  expect(mountainScholarNearby(scholarFixture(),MOUNTAIN_SCHOLAR_PERSON,false,{entityTargets:[{map:MOUNTAIN_SCHOLAR_MAP,x:12,y:20}]})).toBe(false);
 });
 it('meets and opens the guarded trial without optional account reads',()=>{
  const r=scholarFixture(),payload={district:'mountainMaster',at,words:[...MOUNTAIN_SCHOLAR_WORDS],calm:true,token:'scholar-source'};
  expect(canonicalMountainScholarCommand(r,{type:'meet',world:'mountain_village'})).toEqual({type:'meet',world:'mountain_village'});
  expect(mountainScholarReadiness(r,at)).toMatchObject({total:189,taught:189,strong:189,storyReady:true,ready:true});expect(canonicalMountainScholarTrialStart(r,payload)).toEqual(payload);
  expect(r.oasisJourney.mountainScholar.readings).toEqual([]);expect(canonicalMountainScholarTrialStart(r,payload,true)).toBeNull();
 });
 it('keeps unseen, only-heard, fresh, assisted, wrong-modality and future review records out',()=>{
  const id=MOUNTAIN_SCHOLAR_WORDS[0];
  for(const mutate of [r=>delete r.opening.words[id],r=>r.opening.words[id]={heardAt:at},r=>r.opening.words[id].modalities.read={taughtAt:at-120000},r=>r.opening.words[id].modalities.read={taughtAt:at-120000,assisted:2},r=>r.opening.words[id].primary='listen',r=>r.opening.words[id].modalities.read.card.last_review=new Date(at+1).toISOString()]){
   const r=scholarFixture();mutate(r);const p=mountainScholarReadiness(r,at);
   if(!r.opening.words[id]?.modalities?.[wordModality(r.opening,id)]?.taughtAt)expect(p.ready).toBe(false);
   expect(p.strong).toBeLessThan(189);
  }
 });
 it('requires all taught words but retains 97% regional strength rather than quietly requiring 100%',()=>{
  for(const profile of ['reader','letters','beginner']){
   const r=scholarFixture(profile),modality=profile==='beginner'?'listen':'read';
   for(const id of MOUNTAIN_SCHOLAR_WORDS.slice(0,5))delete r.opening.words[id].modalities[modality].delayedRecallAt;
   expect(mountainScholarReadiness(r,at)).toMatchObject({taught:189,strong:184,ready:true});
   delete r.opening.words[MOUNTAIN_SCHOLAR_WORDS[5]].modalities[modality].delayedRecallAt;expect(mountainScholarReadiness(r,at)).toMatchObject({strong:183,ready:false});
  }
 });
 it('actual delayed independent recall uses the existing scheduler while help alone cannot produce it',()=>{
  const r=scholarFixture('beginner'),id=MOUNTAIN_SCHOLAR_WORDS[0];r.opening.words[id].modalities.listen={taughtAt:at-120000};
  expect(applyOpeningAnswer(r.opening,{id,modality:'listen',correct:true,assisted:true,at:at-60000,token:'help',context:'scholar'})).toBe(true);
  expect(r.opening.words[id].modalities.listen.delayedRecallAt).toBeUndefined();
  expect(applyOpeningAnswer(r.opening,{id,modality:'listen',correct:true,at,token:'independent',context:'scholar'})).toBe(true);
  expect(r.opening.words[id].modalities.listen.delayedRecallAt).toBe(at);expect(mountainScholarReadiness(r,at).strong).toBe(189);
 });
 it('has one purposeful connected room and supported reachable recaps, without altering existing landing',()=>{
  const room=MOUNTAIN_SCHOLAR_SPACES[MOUNTAIN_SCHOLAR_MAP],blocked=(x,y)=>nativeSpaceBlocked(room,x,y)||room.people.some(p=>p.x===x&&p.y===y),visited=new Set(),queue=[[room.start.x,room.start.y]];
  while(queue.length){const[x,y]=queue.shift(),key=x+','+y;if(visited.has(key)||blocked(x,y))continue;visited.add(key);for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]])queue.push([x+dx,y+dy]);}
  for(const r of MOUNTAIN_SCHOLAR_RECAPS){const item=room.objects.find(o=>o.id===r.object),support=room.objects.find(o=>o.id===item.on);expect(item.kind).toBe('on-surface');expect(support.kind).toBe('table');expect([...visited].some(k=>{const[x,y]=k.split(',').map(Number);return Math.max(support.x-x,0,x-support.x-(support.w||1)+1)+Math.max(support.y-y,0,y-support.y-1)<=1;})).toBe(true);}
  expect(nativeSpaceBlocked(MOUNTAIN_PASS_SPACES.passlanding,62,32)).toBe(false);expect(MOUNTAIN_PASS_SPACES.passlanding.objects.some(o=>o.id===MOUNTAIN_SCHOLAR_ENTRY.id)).toBe(false);
 });
 it('migrates absent optional state and rejects fabricated, duplicate and impossible reads',()=>{
  expect(validateMountainScholar(undefined)).toEqual(freshMountainScholar());
  for(const v of [null,[],{...freshMountainScholar(),page:true},{...freshMountainScholar(),models:['unknown']},{...freshMountainScholar(),met:true,models:['arrival','arrival']},{...freshMountainScholar(),met:true,readings:['arrival']},{...freshMountainScholar(),returned:true}])expect(()=>validateMountainScholar(v)).toThrow('invalid');
 });
 it('remembers each optional account only after its exact familiar model without changing normal words',()=>{
  const r=scholarFixture(),words=structuredClone(r.opening.words),s=r.oasisJourney.mountainScholar;
  expect(applyMountainScholarEvent(s,{type:'meet'})).toBe(true);
  for(const recap of MOUNTAIN_SCHOLAR_RECAPS){
   const support=MOUNTAIN_SCHOLAR_SPACES[MOUNTAIN_SCHOLAR_MAP].objects.find(o=>o.id===recap.object.replace('-card','-table'));r.opening.position={x:support.x,y:support.y+1,dir:'up'};
   expect(canonicalMountainScholarRecapCommand(r,{type:'recap',id:recap.id})).toBeNull();expect(canonicalMountainScholarRecapCommand(r,{type:'recap-model',id:recap.id,line:'made-up'})).toBeNull();
   const model=canonicalMountainScholarRecapCommand(r,{type:'recap-model',id:recap.id,line:recap.line});expect(applyMountainScholarEvent(s,model)).toBe(true);
   expect(applyMountainScholarEvent(s,canonicalMountainScholarRecapCommand(r,{type:'recap',id:recap.id}))).toBe(true);expect(canonicalMountainScholarRecapCommand(r,{type:'recap',id:recap.id})).toBeNull();
   expect(validateMountainScholar(JSON.parse(JSON.stringify(s)))).toEqual(s);
  }
  expect(s.readings).toHaveLength(6);expect(r.opening.words).toEqual(words);expect(r.oasisJourney.campaign.pages).toEqual(MOUNTAIN_SCHOLAR_PREVIOUS_PAGES);
 });
 it('demo collection has a separate opening and never invents normal passes or learning',()=>{
  const r=scholarFixture();r.opening.facts={};r.opening.words={};r.oasisJourney.campaign.pages=[];r.demo={opening:{...structuredClone(MOUNTAIN_SCHOLAR_POSE),facts:{}}};const before=structuredClone(r);
  expect(canonicalMountainScholarCommand(r,{type:'page',world:'mountain_village'})).toBeNull();expect(canonicalMountainScholarCommand(r,{type:'page',world:'mountain_village'},true)).toEqual({type:'page',world:'mountain_village'});expect(r).toEqual(before);
 });
});
