import {describe,it,expect} from 'vitest';
import fs from 'node:fs';
import {freshCoastalBoatyard,validateCoastalBoatyard,applyCoastalBoatyardEvent,coastalBoatyardConversation,coastalBoatyardReadings,COASTAL_BOATYARD_DEMO_SKIPS} from '../oasis/coastalBoatyard.js';
import {freshCoastalBoatyardWork,validateCoastalBoatyardWork,coastalBoatyardStock,applyCoastalBoatyardWorkEvent} from '../oasis/coastalBoatyardWork.js';
import {coastalBoatyardCommandResult,withCoastalBoatyardLeaf} from '../oasis/coastalBoatyardSave.js';
import {coastalBoatyardAvailable,canonicalCoastalBoatyardCommand,coastalBoatyardCanWrite} from '../oasis/coastalBoatyardCommands.js';
import {coastalBoatyardReadiness,coastalBoatyardStoryReady} from '../oasis/coastalBoatyardReadiness.js';
import {COASTAL_BOATYARD_DEMO_MOMENTS,coastalBoatyardDemoMoment,coastalBoatyardDemoPose} from '../oasis/coastalBoatyardDemo.js';
import {COASTAL_BOATYARD_WORDS,COASTAL_BOATYARD_REUSES,COASTAL_BOATYARD_BUDGET,COASTAL_BOATYARD_STUDIES} from '../oasis/coastalBoatyardCurriculum.js';
import {COASTAL_BOATYARD_SPACES} from '../oasis/coastalBoatyardPlaces.js';
import {projectCoastalBoatyardSpace,coastalBoatyardPlayerCarry,coastalBoatyardCradleSupport} from '../oasis/coastalBoatyardProjection.js';
import {COASTAL_BOATYARD_ART} from '../oasis/coastalBoatyardArt.js';
import {NATIVE_WORDS} from '../oasis/roadCurriculum.js';
import {COASTAL_ARRIVAL_WORDS} from '../oasis/coastalArrivalWords.js';
import {nativeSpaceBlocked} from '../oasis/nativePlaceTools.js';
import {runCoastalBoatyardSource,coastalBoatyardSourceFixture,coastalBoatyardApproach} from '../../../scripts/coastalBoatyardSourceExercise.mjs';
const fixture=coastalBoatyardSourceFixture('beginner');
const normalBranches={};
const stateAt=(id,variant='two-piece',profile='beginner',demo=true)=>{const state=structuredClone(fixture);if(!demo)normalBranches[profile+variant]??=runCoastalBoatyardSource({profile,variant});state.oasisJourney.coastalBoatyard=demo?coastalBoatyardDemoMoment(id,variant):structuredClone(normalBranches[profile+variant].milestones[id]);const o=state.opening;o.profile=profile;const modality=profile==='beginner'?'listen':'read';for(const record of Object.values(o.words))record.modalities[modality]={taughtAt:100};Object.assign(o,coastalBoatyardDemoPose(id,variant));if(demo)state.demo={opening:structuredClone(o)};return state;};
describe('Boatyard canonical source branches',()=>{
 for(const profile of ['beginner','reader','letters'])for(const variant of ['two-piece','three-piece'])it(`${profile} ${variant} preserves its source predecessor and restores every event`,()=>{
  const result=runCoastalBoatyardSource({profile,variant}),s=result.state.oasisJourney.coastalBoatyard;
  expect(result.events).toBe(148);expect(result.restores).toBe(148);expect(result.wrongRecoveries).toBe(8);expect(result.writes).toBe(profile==='beginner'?0:2);
  expect(s.readings).toHaveLength(4);expect(s.returns).toHaveLength(6);expect(s.original).toBe(1);expect(s.current).toBe(variant==='two-piece'?2:3);expect(s.repetitions).toBe(3);
  expect(coastalBoatyardReadiness(result.state,5000).ready).toBe(false);expect(coastalBoatyardStoryReady(s)).toBe(true);
 });
 it('requires the actual Arrival fact, complete normal source predecessor and six distinct earlier pages',()=>{
  expect(coastalBoatyardAvailable(fixture)).toBe(true);
  for(const change of [s=>s.opening.facts.coastalArrivalPassed=false,s=>s.opening.facts.mountainMasterPassed=false,s=>s.oasisJourney.coastalArrival.phase='idle',s=>s.oasisJourney.campaign.pages.pop(),s=>s.oasisJourney.campaign.pages=['mountain_village','mountain_village']]){
   const state=structuredClone(fixture);change(state);expect(coastalBoatyardAvailable(state)).toBe(false);
  }
  expect(coastalBoatyardAvailable({},true)).toBe(true);
 });
 it('adds only its validated leaf and never alters an imported container',()=>{
  const old={campaign:{pages:['existing']},coastalArrival:{sentinel:true},unrelated:[1]},copy=structuredClone(old),next=withCoastalBoatyardLeaf(old);
  expect(old).toEqual(copy);expect(next.campaign).toBe(old.campaign);expect(next.coastalArrival).toBe(old.coastalArrival);expect(next.coastalBoatyard).toEqual(freshCoastalBoatyard());
  expect(()=>withCoastalBoatyardLeaf({...old,coastalBoatyard:{broken:true}})).toThrow();expect(old).toEqual(copy);
 });
});
describe('finite repair conservation and saves',()=>{
 it('retains three cloth units across stock, held patch, remnant and mounted sail',()=>{
  for(const variant of ['two-piece','three-piece'])for(const id of Object.keys(COASTAL_BOATYARD_DEMO_MOMENTS)){
   const w=coastalBoatyardDemoMoment(id,variant).work,stock=coastalBoatyardStock(w);
   for(const[key,total]of Object.entries({plank:1,pegs:2,wax:1,cloth:3,thread:1}))expect(Object.values(stock[key]).reduce((a,b)=>a+b,0)).toBe(total);
  }
  expect(coastalBoatyardStock(coastalBoatyardDemoMoment('reported','two-piece').work).cloth).toEqual({rack:0,patch:0,remnant:1,installed:2});
  expect(coastalBoatyardStock(coastalBoatyardDemoMoment('reported','three-piece').work).cloth).toEqual({rack:0,patch:0,remnant:0,installed:3});
 });
 it('rejects skipped work, stale work revisions, duplicate supplies and wrong measurements',()=>{
  const s=coastalBoatyardDemoMoment('hull-work','two-piece').work,before=structuredClone(s);
  for(const e of [{type:'work',id:'fit-plank',workRevision:0},{type:'work',id:'take-kit',workRevision:1},{type:'measure-sail',amount:2}])expect(applyCoastalBoatyardWorkEvent(s,e)).toBe(false);
  expect(s).toEqual(before);expect(applyCoastalBoatyardWorkEvent(s,{type:'work',id:'take-kit',workRevision:0})).toBe(true);expect(applyCoastalBoatyardWorkEvent(s,{type:'work',id:'take-kit',workRevision:0})).toBe(false);
  const cut=coastalBoatyardDemoMoment('sail-work','two-piece').work;expect(applyCoastalBoatyardWorkEvent(cut,{type:'work',id:'cut-patch',workRevision:4,amount:3})).toBe(false);
 });
 it('rejects a completed demo preset disguised as a normal earned history',()=>{const s=coastalBoatyardDemoMoment('reported','two-piece');s.demoSkips=[];expect(()=>validateCoastalBoatyard(s)).toThrow();});
 it('rejects malformed work ownership and phase consequences atomically',()=>{
  const base=coastalBoatyardDemoMoment('patch-cut','two-piece');
  for(const change of [s=>s.work.held='kit',s=>s.work.tasks.push('mount-sail'),s=>s.work.hullChecked=false,s=>s.work.measured=false,s=>s.current=1,s=>s.retainedOld=false,s=>s.version=2,s=>s.unrecognised=true,s=>s.readings=['original'],s=>s.readingModels={bad:[]}]){const copy=structuredClone(base);change(copy);expect(()=>validateCoastalBoatyard(copy,{demo:true})).toThrow();}
  expect(validateCoastalBoatyardWork()).toEqual(freshCoastalBoatyardWork());
 });
 it('projects actual finite kit/remnant presence, permanent hull repair and dedicated held art',()=>{
  const initial=projectCoastalBoatyardSpace('coastalBoatyardTimber',freshCoastalBoatyardWork());expect(initial.objects.some(o=>o.id==='coastalBoatyard-hull-kit')).toBe(true);
  const held=coastalBoatyardDemoMoment('kit-held','two-piece').work;expect(projectCoastalBoatyardSpace('coastalBoatyardTimber',held).objects.some(o=>o.id==='coastalBoatyard-hull-kit')).toBe(false);
  const cut=coastalBoatyardDemoMoment('patch-cut','two-piece').work;expect(projectCoastalBoatyardSpace('coastalBoatyardLoft',cut).objects.find(o=>o.id==='coastalBoatyard-cloth-remnant').units).toBe(1);
  expect(projectCoastalBoatyardSpace('coastalBoatyardSlip',cut).objects.find(o=>o.id==='coastalBoatyard-boat').completedHull).toBe(true);
  for(const dir of ['down','left','right','up']){const grip=coastalBoatyardPlayerCarry(held,dir);expect(grip.carryAsset).toBe('coastalBoatyard-kit-held');expect(grip.scale).toBe(1);expect(grip.carryGrip.y).toBeGreaterThanOrEqual(8);}
  expect(coastalBoatyardPlayerCarry(freshCoastalBoatyardWork())).toBeNull();
 });
 it('requires the cradle support to match its actual native sprite geometry',()=>{
  const map={id:'coastalBoatyardSlip',supports:[],sprites:[{objectId:'coastalBoatyard-cradle',x:384,y:336,width:96,height:48},{objectId:'coastalBoatyard-boat',x:384,y:320,width:96,height:64}]};
  const projected=coastalBoatyardCradleSupport(map);expect(projected.sprites[1].supportId).toBe('coastalBoatyard-cradle');expect(projected.supports[0].width).toBe(96);expect(map.supports).toEqual([]);
  expect(()=>coastalBoatyardCradleSupport({...map,sprites:[map.sprites[0],{...map.sprites[1],x:400}]})).toThrow('cradle attachment');
 });
});
describe('native physical and profile guards',()=>{
 it('rejects remote, occupied and in-flight physical work without changing the source leaf',()=>{
  const state=stateAt('hull-work','two-piece','beginner',false),event={type:'work',id:'take-kit',workRevision:0},before=structuredClone(state);
  expect(coastalBoatyardCommandResult(state,event)).not.toBeNull();expect(state).toEqual(before);
  state.opening.position={x:20,y:24,dir:'up'};expect(coastalBoatyardCommandResult(state,event)).toBeNull();
  state.opening.position={x:13,y:11,dir:'up'};expect(coastalBoatyardCommandResult(state,event)).toBeNull();
  Object.assign(state.opening,coastalBoatyardDemoPose('hull-work','two-piece'));expect(coastalBoatyardCommandResult(state,event,{physical:{playerTarget:{map:state.opening.map,x:20,y:20}}})).toBeNull();
  expect(coastalBoatyardCommandResult(state,event,{physical:{entityTargets:[{map:state.opening.map,...state.opening.position}]}})).toBeNull();
 });
 it('requires hearing, both actual model completions and mandatory repetition before a correct selection',()=>{
  const state=stateAt('plan-talk','two-piece','beginner',false),s=state.oasisJourney.coastalBoatyard,c=coastalBoatyardConversation(s),ctx={id:c.id,turn:0,revision:s.revision,map:c.map,person:c.person};
  expect(applyCoastalBoatyardEvent(s,{type:'answer',...ctx,selected:'cbFiniteKit',mode:'selected',token:'a',at:1})).toBe(false);
  applyCoastalBoatyardEvent(s,{type:'hear',...ctx});applyCoastalBoatyardEvent(s,{type:'model',...ctx,line:'cbFiniteKit'});expect(applyCoastalBoatyardEvent(s,{type:'answer',...ctx,selected:'cbFiniteKit',mode:'selected',token:'b',at:2})).toBe(false);
  applyCoastalBoatyardEvent(s,{type:'model',...ctx,line:'cbWrongKit'});expect(applyCoastalBoatyardEvent(s,{type:'answer',...ctx,selected:'cbFiniteKit',mode:'selected',token:'c',at:3})).toBe(true);
  const t=c.turns[1],next={...ctx,turn:1};applyCoastalBoatyardEvent(s,{type:'hear',...next});for(const line of t.choices)applyCoastalBoatyardEvent(s,{type:'model',...next,line});expect(applyCoastalBoatyardEvent(s,{type:'answer',...next,selected:t.answer,mode:'selected',token:'d',at:4})).toBe(false);
  applyCoastalBoatyardEvent(s,{type:'replay',...next,line:t.repeat});expect(applyCoastalBoatyardEvent(s,{type:'answer',...next,selected:t.answer,mode:'selected',token:'e',at:5})).toBe(true);
 });
 it('rejects untaught modality, stale conversation tokens and beginner writing',()=>{
  const state=stateAt('welcome-talk','two-piece','beginner',false),s=state.oasisJourney.coastalBoatyard,c=coastalBoatyardConversation(s),e={type:'hear',id:c.id,turn:0,revision:s.revision};
  expect(canonicalCoastalBoatyardCommand(state,e)).not.toBeNull();expect(canonicalCoastalBoatyardCommand(state,{...e,revision:0})).toBeNull();
  delete state.opening.words.qarib.modalities.listen;expect(canonicalCoastalBoatyardCommand(state,e)).toBeNull();
  const account=stateAt('account-talk','two-piece','beginner',false);account.oasisJourney.coastalBoatyard.turn=2;expect(coastalBoatyardCanWrite(account.opening,account.oasisJourney.coastalBoatyard)).toBe(false);
 });
 it('strips raw written replies from canonical commands and saved attempts',()=>{
  const state=stateAt('account-talk','two-piece','reader',false),s=state.oasisJourney.coastalBoatyard;const saved=normalBranches['readertwo-piece'].state.oasisJourney.coastalBoatyard;const attempts=saved.attempts.filter(a=>a.revision<s.revision||a.revision===s.revision&&a.turn<2);s.turn=2;s.attempts=structuredClone(attempts);s.heard=true;s.supported=true;s.models=['cbCutTwo','cbCutThree'];s.practised=[...new Set([...saved.practised,...s.models])];coastalBoatyardApproach(state,{map:'coastalBoatyardLaunch',person:'coastalBoatyardMarwan'});
  const command=canonicalCoastalBoatyardCommand(state,{type:'answer',id:'account',turn:2,revision:s.revision,mode:'written',text:'قَطَعْتُ قِطْعَتَيْنِ، وَبَقِيَتْ قِطْعَةٌ وَاحِدَةٌ.',token:'written-one',at:1});expect(command.selected).toBe('cbCutTwo');expect(command.text).toBeUndefined();
  const next=coastalBoatyardCommandResult(state,{...command,mode:'written',text:'قَطَعْتُ قِطْعَتَيْنِ، وَبَقِيَتْ قِطْعَةٌ وَاحِدَةٌ.'});expect(next.attempts.at(-1).text).toBeUndefined();
 });
 it('makes supported readings wait for both models and rejects the wrong account',()=>{
  const state=stateAt('reported','two-piece','beginner',false),s=state.oasisJourney.coastalBoatyard,r=coastalBoatyardReadings(s)[2];coastalBoatyardApproach(state,{map:r.map,object:r.object});
  expect(coastalBoatyardCommandResult(state,{type:'reading',id:r.id,selected:r.answer})).toBeNull();
  for(const line of r.models)state.oasisJourney.coastalBoatyard=coastalBoatyardCommandResult(state,{type:'reading-model',id:r.id,line});
  expect(coastalBoatyardCommandResult(state,{type:'reading',id:r.id,selected:'cbMeasuredThree'})).toBeNull();expect(coastalBoatyardCommandResult(state,{type:'reading',id:r.id,selected:r.answer})).not.toBeNull();
 });
});
describe('demo, source evidence and connected places',()=>{
 it('restores 58 authored leaves without normal learning and rejects each as a normal save',()=>{
  let count=0;for(const variant of ['two-piece','three-piece'])for(const id of Object.keys(COASTAL_BOATYARD_DEMO_MOMENTS)){const s=coastalBoatyardDemoMoment(id,variant);expect(validateCoastalBoatyard(JSON.parse(JSON.stringify(s)),{demo:true})).toEqual(s);expect(s.practised).toEqual([]);expect(s.attempts).toEqual([]);expect(()=>validateCoastalBoatyard(s)).toThrow();const p=coastalBoatyardDemoPose(id,variant);expect(nativeSpaceBlocked(COASTAL_BOATYARD_SPACES[p.map],p.position.x,p.position.y)).toBe(false);count++;}expect(count).toBe(58);
 });
 it('continues every chapter to the same conserved ending and keeps skips out of normal access',()=>{
  for(const variant of ['two-piece','three-piece'])for(const id of Object.keys(COASTAL_BOATYARD_DEMO_MOMENTS)){
   const s=coastalBoatyardDemoMoment(id,variant);expect(applyCoastalBoatyardEvent(s,{type:'skip',id:'readings',variant},{demo:true})).toBe(true);expect(s.phase).toBe('reported');expect(s.work.tasks).toHaveLength(7);expect(s.readings).toHaveLength(4);expect(s.attempts).toEqual([]);expect(coastalBoatyardStoryReady(s)).toBe(false);
  }
  const s=freshCoastalBoatyard();for(const id of COASTAL_BOATYARD_DEMO_SKIPS)expect(applyCoastalBoatyardEvent(s,{type:'skip',id})).toBe(false);expect(s).toEqual(freshCoastalBoatyard());
 });
 it('uses 24 exact local forms without Arrival, Baghdad or registered ID/form collisions',()=>{
  const evidence=JSON.parse(fs.readFileSync('docs/complete-game/coastalBoatyardLexicon.json')),earlier={...NATIVE_WORDS,...COASTAL_ARRIVAL_WORDS},norm=s=>s.normalize('NFKC').replace(/[\u064B-\u065F\u0670]/g,'');
  expect(evidence.sourceSha256).toBe('21109d073ba3c433d47f5621b8547268d1814f930c97c1d5da52d479a4dab549');expect(Object.keys(evidence.words)).toHaveLength(24);
  for(const[id,word]of Object.entries(COASTAL_BOATYARD_WORDS)){expect(earlier[id]).toBeUndefined();expect(['tarjama','matn','hashiya','nasikh']).not.toContain(id);expect(Object.values(earlier).some(v=>norm(v.ar)===norm(word.ar))).toBe(false);const proof=evidence.words[id];expect(word.ar).toBe(proof.canonicalForm+'ٌ');expect(proof.sourceForms.some(f=>f.form===proof.canonicalForm&&f.tags.includes('canonical'))).toBe(true);expect(proof.sourceSense.glosses).toContain(proof.selectedGloss);expect(proof.sourceLineSha256).toMatch(/^[a-f0-9]{64}$/);expect(word.review).toBe('pending-native-review');}
  for(const id of COASTAL_BOATYARD_REUSES)expect(earlier[id]).toBeDefined();expect(COASTAL_BOATYARD_BUDGET.arrival+COASTAL_BOATYARD_BUDGET.boatyard+COASTAL_BOATYARD_BUDGET.future.reduce((a,b)=>a+b)).toBe(140);
  expect(new Set(Object.values(COASTAL_BOATYARD_STUDIES).flatMap(s=>s.words)).size).toBeGreaterThan(24);
 });
 it('gives every internal portal, support and person a reachable approach at native scale',()=>{
  for(const[id,map]of Object.entries(COASTAL_BOATYARD_SPACES)){
   const seen=new Set(),queue=[[map.start.x,map.start.y]],blocked=(x,y)=>nativeSpaceBlocked(map,x,y)||map.people.some(p=>p.x===x&&p.y===y);
   while(queue.length){const[x,y]=queue.shift(),key=x+':'+y;if(seen.has(key)||blocked(x,y))continue;seen.add(key);for(const[dx,dy]of [[1,0],[-1,0],[0,1],[0,-1]])queue.push([x+dx,y+dy]);}
   expect(seen.size).toBeGreaterThan(300);
   for(const object of [...map.objects,...map.people]){const b=object.on?map.objects.find(o=>o.id===object.on):object;
    if(object.kind==='native-art'&&!object.activity&&!object.doors||object.kind==='bookshelf')continue;
    expect([...seen].some(key=>{const[x,y]=key.split(':').map(Number);return Math.max(b.x-x,0,x-b.x-(b.w||1)+1)+Math.max(b.y-y,0,y-b.y-(b.h||1)+1)<=1;}),id+':'+object.id).toBe(true);
   }
   for(const o of map.objects.filter(o=>o.warp&&!o.requiresIntegration)){const target=COASTAL_BOATYARD_SPACES[o.warp.to];expect(target).toBeDefined();expect(nativeSpaceBlocked(target,o.warp.x,o.warp.y)).toBe(false);expect(target.people.some(p=>p.x===o.warp.x&&p.y===o.warp.y)).toBe(false);}
  }
  expect(COASTAL_BOATYARD_ART['coastalBoatyard-kit-held']).toMatchObject({w:16,h:16});expect(COASTAL_BOATYARD_ART['coastalBoatyard-patch-stitched']).toMatchObject({w:16,h:16});
 });
});
