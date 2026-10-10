import {describe,it,expect} from 'vitest';
import {readFileSync} from 'node:fs';
import {freshCoastalArrival,validateCoastalArrival,applyCoastalArrivalEvent,coastalArrivalConversation,coastalArrivalReadings,COASTAL_ARRIVAL_DEMO_SKIPS} from '../oasis/coastalArrival.js';
import {freshCoastalArrivalWork,validateCoastalArrivalWork,coastalArrivalCargoLocation,applyCoastalArrivalWorkEvent} from '../oasis/coastalArrivalWork.js';
import {COASTAL_ARRIVAL_WORDS,COASTAL_ARRIVAL_STUDIES,COASTAL_ARRIVAL_REGIONAL_ALLOCATION,COASTAL_ARRIVAL_REUSES} from '../oasis/coastalArrivalCurriculum.js';
import {COASTAL_ARRIVAL_SPACES,COASTAL_ARRIVAL_CAST,COASTAL_ARRIVAL_ART_CONTRACT} from '../oasis/coastalArrivalPlaces.js';
import {COASTAL_ARRIVAL_DEMO_MOMENTS,coastalArrivalDemoMoment,coastalArrivalDemoPose} from '../oasis/coastalArrivalDemo.js';
import {canonicalCoastalArrivalCommand,coastalArrivalAvailable,coastalArrivalCanWrite} from '../oasis/coastalArrivalCommands.js';
import {coastalArrivalCommandResult,withCoastalArrivalLeaf} from '../oasis/coastalArrivalSave.js';
import {coastalArrivalStoryReady,coastalArrivalReadiness} from '../oasis/coastalArrivalReadiness.js';
import {projectCoastalArrivalSpace,coastalArrivalPlayerCarry,projectCoastalArrivalMap} from '../oasis/coastalArrivalProjection.js';
import {buildOpeningPlacements} from '../opening/placements.js';
import {COASTAL_ARRIVAL_ART} from '../oasis/coastalArrivalArt.js';
import {COASTAL_ARRIVAL_IDS} from '../oasis/coastalArrivalPlaces.js';
import {nativeSpaceBlocked} from '../oasis/nativePlaceTools.js';
import {NATIVE_WORDS} from '../oasis/roadCurriculum.js';
import {coastalArrivalTeachingDefinition} from '../oasis/coastalArrivalTeaching.js';
import {runCoastalArrivalSource,coastalArrivalSourceFixture,coastalArrivalApproach} from '../../../scripts/coastalArrivalSourceExercise.mjs';
const copy=x=>JSON.parse(JSON.stringify(x));
describe('Arrival Quay source and registered definitions',()=>{
 for(const profile of ['beginner','reader','letters'])for(const variant of ['warehouse-first','court-first'])it(`retains actual two deliveries, correction, readings and earlier records: ${profile}/${variant}`,()=>{
  const r=runCoastalArrivalSource({profile,variant});expect(r.events).toBe(137);expect(r.restores).toBe(r.events);expect(r.wrongRecoveries).toBe(9);expect(r.writes).toBe(profile==='beginner'?0:3);expect(r.state.oasisJourney.coastalArrival.readings).toHaveLength(4);expect(r.state.oasisJourney.coastalArrival.returns).toHaveLength(6);expect(r.state.oasisJourney.coastalArrival.retainedOld).toBe(true);expect(r.state.oasisJourney.coastalArrival.work.tasks).toEqual(['take-one','deliver-one','take-two','deliver-two']);expect(coastalArrivalReadiness(r.state,5000).ready).toBe(false);
 });
 it('requires all six distinct prior pages and the earned Mountain scholar fact',()=>{
  const s=coastalArrivalSourceFixture();expect(coastalArrivalAvailable(s)).toBe(true);s.oasisJourney.campaign.pages.pop();expect(coastalArrivalAvailable(s)).toBe(false);s.oasisJourney.campaign.pages.push('bedouin_camp');expect(coastalArrivalAvailable(s)).toBe(false);expect(coastalArrivalAvailable(s,true)).toBe(true);s.opening.facts.mountainMasterPassed=false;expect(coastalArrivalAvailable(s)).toBe(false);
 });
 it('does not create readiness from hearing or taught-only fixtures',()=>{
  const r=runCoastalArrivalSource();expect(coastalArrivalStoryReady(r.state.oasisJourney.coastalArrival)).toBe(true);const p=coastalArrivalReadiness(r.state,5000);expect(p.taught).toBe(20);expect(p.strong).toBe(0);expect(p.ready).toBe(false);
 });
 it('blocks normal demo commands even at a physically valid pose',()=>{const s=coastalArrivalSourceFixture();expect(canonicalCoastalArrivalCommand(s,{type:'skip',id:'report'})).toBeNull();expect(coastalArrivalCommandResult(s,{type:'skip',id:'reading'})).toBeNull();expect(applyCoastalArrivalEvent(s.oasisJourney.coastalArrival,{type:'skip',id:'report'})).toBe(false);});
 it('preserves the story while the world clock or physical player is halted',()=>{const state=coastalArrivalSourceFixture(),event={type:'start',variant:'warehouse-first'},before=copy(state.oasisJourney);expect(canonicalCoastalArrivalCommand(state,event,false,{halted:true})).toBeNull();state.time={isPaused:true};expect(coastalArrivalCommandResult(state,event)).toBeNull();expect(state.oasisJourney).toEqual(before);});
 it('blocks remote, occupied, in-flight, untaught and stale exchanges without changing input',()=>{
  const state=coastalArrivalSourceFixture(),begin=coastalArrivalCommandResult(state,{type:'start',variant:'warehouse-first'});state.oasisJourney.coastalArrival=begin;
  const c=coastalArrivalConversation(begin),e={type:'hear',id:c.id,turn:0,revision:begin.revision};expect(canonicalCoastalArrivalCommand(state,e)).not.toBeNull();
  const before=copy(state);expect(canonicalCoastalArrivalCommand(state,{...e,revision:0})).toBeNull();expect(canonicalCoastalArrivalCommand(state,e,false,{playerTarget:{map:'harbourarrival',x:28,y:27}})).toBeNull();expect(canonicalCoastalArrivalCommand(state,e,false,{entityTargets:[{map:'harbourarrival',x:28,y:26}]})).toBeNull();expect(state).toEqual(before);
  state.opening.position={x:29,y:26,dir:'up'};expect(canonicalCoastalArrivalCommand(state,e)).toBeNull();state.opening.position={x:20,y:20,dir:'up'};expect(canonicalCoastalArrivalCommand(state,e)).toBeNull();state.opening.position={x:28,y:26,dir:'right'};delete state.opening.words.mina;expect(canonicalCoastalArrivalCommand(state,e)).toBeNull();
 });
 it('only accepts finished playback before heard models and both completed models before selected replies',()=>{
  const state=coastalArrivalSourceFixture();state.oasisJourney.coastalArrival=coastalArrivalCommandResult(state,{type:'start',variant:'warehouse-first'});const s=state.oasisJourney.coastalArrival,c=coastalArrivalConversation(s),t=c.turns[0],ctx={id:c.id,turn:0,revision:s.revision};
  expect(coastalArrivalCommandResult(state,{type:'model',...ctx,line:t.answer})).toBeNull();expect(coastalArrivalCommandResult(state,{type:'answer',...ctx,selected:t.answer,mode:'selected',token:'premature',at:1000})).toBeNull();
  state.oasisJourney.coastalArrival=coastalArrivalCommandResult(state,{type:'hear',...ctx});state.oasisJourney.coastalArrival=coastalArrivalCommandResult(state,{type:'model',...ctx,line:t.answer});expect(coastalArrivalCommandResult(state,{type:'answer',...ctx,selected:t.answer,mode:'selected',token:'partial',at:1000})).toBeNull();
 });
 it('requires a repeated clarification before its correct answer',()=>{
  const s=coastalArrivalDemoMoment('clarification','warehouse-first'),c=coastalArrivalConversation(s),t=c.turns[0],ctx={id:c.id,turn:0,revision:s.revision,map:c.map,person:c.person};applyCoastalArrivalEvent(s,{type:'hear',...ctx},{demo:true});for(const line of t.choices)applyCoastalArrivalEvent(s,{type:'model',...ctx,line},{demo:true});expect(applyCoastalArrivalEvent(s,{type:'answer',...ctx,selected:t.answer,mode:'selected',token:'without-repeat',at:1000},{demo:true})).toBe(false);expect(applyCoastalArrivalEvent(s,{type:'replay',...ctx,line:t.repeat},{demo:true})).toBe(true);expect(applyCoastalArrivalEvent(s,{type:'answer',...ctx,selected:t.answer,mode:'selected',token:'repeated',at:1000},{demo:true})).toBe(true);
 });
 it('keeps beginner writing unavailable and strips raw typed text from canonical commands',()=>{
  const r=runCoastalArrivalSource({profile:'reader'}),state=r.state;const s=coastalArrivalDemoMoment('account','warehouse-first');s.demoSkips=[];state.oasisJourney.coastalArrival=s;coastalArrivalApproach(state,{map:'harbourlookout',person:'quayaminmentor'});s.turn=1;const c=coastalArrivalConversation(s),t=c.turns[1];s.practised=[...t.choices];state.opening.profile='beginner';expect(coastalArrivalCanWrite(state.opening,s)).toBe(false);state.opening.profile='reader';expect(coastalArrivalCanWrite(state.opening,s)).toBe(true);const e=canonicalCoastalArrivalCommand(state,{type:'answer',id:c.id,turn:1,revision:s.revision,mode:'written',text:'سَلَّمْتُ الصُّنْدُوقَ الْأَوَّلَ فِي الْمَخْزَنِ.',token:'written',at:1234});expect(e.selected).toBe(t.answer);expect(e).not.toHaveProperty('text');
 });
 it('conserves the same two crates with finite ordered tasks',()=>{
  const s=freshCoastalArrivalWork();expect(applyCoastalArrivalWorkEvent(s,{type:'take-crate',id:'one'})).toBe(false);applyCoastalArrivalWorkEvent(s,{type:'begin',variant:'warehouse-first'});applyCoastalArrivalWorkEvent(s,{type:'check-manifest',count:2,destination:'warehouse'});expect(applyCoastalArrivalWorkEvent(s,{type:'take-crate',id:'two'})).toBe(false);expect(applyCoastalArrivalWorkEvent(s,{type:'take-crate',id:'one'})).toBe(true);expect(coastalArrivalCargoLocation(s,'one')).toBe('held');expect(applyCoastalArrivalWorkEvent(s,{type:'take-crate',id:'one'})).toBe(false);expect(applyCoastalArrivalWorkEvent(s,{type:'deliver-crate',id:'one',destination:'court'})).toBe(false);expect(applyCoastalArrivalWorkEvent(s,{type:'deliver-crate',id:'one',destination:'warehouse'})).toBe(true);expect(applyCoastalArrivalWorkEvent(s,{type:'take-crate',id:'two'})).toBe(false);expect(applyCoastalArrivalWorkEvent(s,{type:'revise-manifest',destination:'court'})).toBe(true);expect(applyCoastalArrivalWorkEvent(s,{type:'confirm-correction'})).toBe(true);expect(applyCoastalArrivalWorkEvent(s,{type:'take-crate',id:'two'})).toBe(true);expect(coastalArrivalCargoLocation(s,'one')).toBe('warehouse');expect(coastalArrivalCargoLocation(s,'two')).toBe('held');expect(applyCoastalArrivalWorkEvent(s,{type:'deliver-crate',id:'two',destination:'court'})).toBe(true);expect(applyCoastalArrivalWorkEvent(s,{type:'take-crate',id:'one'})).toBe(false);expect(validateCoastalArrivalWork(s)).toEqual(s);
 });
 it('projects held work at native scale and removes the crate from its supported rack',()=>{
  const s=coastalArrivalDemoMoment('first-carry','warehouse-first'),space=projectCoastalArrivalSpace('arrivalquay',s.work);expect(space.objects.filter(x=>x.id.startsWith('quay-crate'))).toHaveLength(1);expect(space.objects.find(x=>x.id==='quay-crate-two').on).toBe('quay-cargo-rack');for(const dir of ['down','left','right','up'])expect(coastalArrivalPlayerCarry(s.work,dir).carryAsset).toBe('coastal-arrival-crate');expect(COASTAL_ARRIVAL_ART_CONTRACT.castWidth).toBe(16);expect(COASTAL_ARRIVAL_ART_CONTRACT.castHeight).toBe(24);expect(COASTAL_ARRIVAL_ART_CONTRACT.registered).toBe(false);
 });
 it('projects runtime cargo at the exact compiled support positions and preserves static collision/cast',()=>{
  const base=buildOpeningPlacements({spaces:COASTAL_ARRIVAL_SPACES,ids:COASTAL_ARRIVAL_IDS,assets:COASTAL_ARRIVAL_ART,cast:COASTAL_ARRIVAL_CAST});
  for(const variant of ['warehouse-first','court-first'])for(const id of ['first-pickup','first-carry','clerk','second-carry','recipient']){
   const story=coastalArrivalDemoMoment(id,variant),sourceSpaces=Object.fromEntries(Object.keys(COASTAL_ARRIVAL_SPACES).map(k=>[k,projectCoastalArrivalSpace(k,story.work)])),compiled=buildOpeningPlacements({spaces:sourceSpaces,ids:COASTAL_ARRIVAL_IDS,assets:COASTAL_ARRIVAL_ART,cast:COASTAL_ARRIVAL_CAST});
   let crates=0;
   for(const mapId of Object.keys(COASTAL_ARRIVAL_SPACES)){
    const before=copy(base.maps[mapId]),projected=projectCoastalArrivalMap(base.maps[mapId],story),physical=compiled.maps[mapId];
    expect(base.maps[mapId]).toEqual(before);expect(projected.people).toBe(base.maps[mapId].people);expect(projected.collision).toBe(base.maps[mapId].collision);
    const cargo=x=>x.sprites.filter(q=>q.objectId.startsWith('quay-crate')).map(({id,...q})=>q);expect(cargo(projected)).toEqual(cargo(physical));crates+=cargo(projected).length;
    const interactions=x=>x.interactions.filter(q=>q.id.startsWith('quay-crate'));expect(interactions(projected)).toEqual(interactions(physical));
   }
   expect(crates+(story.work.held?1:0)).toBe(2);
  }
 });
 it('migrates only an absent new leaf and preserves every earlier leaf',()=>{const prior={campaign:{pages:['oasis_village']},old:{note:'prior'}};const next=withCoastalArrivalLeaf(prior);expect(next.coastalArrival).toEqual(freshCoastalArrival());expect(next.old).toBe(prior.old);expect(next.campaign).toBe(prior.campaign);expect(prior).not.toHaveProperty('coastalArrival');});
 const malformed=[['unknown field',s=>s.rawText='private'],['unknown phase',s=>s.phase='complete'],['revision mismatch',s=>s.revision=99],['wrong original',s=>s.original='court'],['wrong changed destination',s=>s.current='warehouse'],['missing retained old',s=>s.retainedOld=false],['duplicated work',s=>s.work.tasks.push('take-one')],['invented held',s=>s.work.held='one'],['missing first delivery',s=>s.work.tasks=['take-two','deliver-two']],['foreign reading',s=>s.readings.push('invented')],['unsupported reading',s=>delete s.readingModels.arrival],['foreign return',s=>s.returns.push('invented')],['raw attempt',s=>s.attempts[0].selected='invented'],['forged correctness',s=>s.attempts[0].correct=!s.attempts[0].correct],['demo progress',s=>s.demoSkips=['report']]];
 for(const [label,mutate]of malformed)it(`rejects ${label} without changing the caller's leaf`,()=>{const s=copy(runCoastalArrivalSource().state.oasisJourney.coastalArrival);mutate(s);const before=copy(s);expect(()=>validateCoastalArrival(s)).toThrow();expect(s).toEqual(before);});
 it('does not permit supported readings before a completed actual report',()=>{const s=freshCoastalArrival();s.readings=['arrival'];s.readingModels.arrival=['caShipMorning','caShipEvening'];expect(()=>validateCoastalArrival(s)).toThrow();});
 for(const variant of ['warehouse-first','court-first'])it(`validates all authored demo moments and forward skips without learning: ${variant}`,()=>{
  for(const id of Object.keys(COASTAL_ARRIVAL_DEMO_MOMENTS)){
   const s=coastalArrivalDemoMoment(id,variant),pose=coastalArrivalDemoPose(id,variant);expect(validateCoastalArrival(copy(s),{demo:true})).toEqual(s);expect(nativeSpaceBlocked(COASTAL_ARRIVAL_SPACES[pose.map],pose.position.x,pose.position.y)).toBe(false);expect(s.attempts).toEqual([]);expect(s.practised).toEqual([]);expect(applyCoastalArrivalEvent(s,{type:'skip',id:'reading',variant},{demo:true})).toBe(true);expect(s.phase).toBe('reported');expect(validateCoastalArrival(s,{demo:true})).toEqual(s);expect(coastalArrivalStoryReady(s)).toBe(false);
  }
  const s=freshCoastalArrival();for(const id of COASTAL_ARRIVAL_DEMO_SKIPS){expect(applyCoastalArrivalEvent(s,{type:'skip',id,variant},{demo:true})).toBe(true);validateCoastalArrival(s,{demo:true});}expect(s.demoSkips).toEqual(COASTAL_ARRIVAL_DEMO_SKIPS);expect(s.readings).toHaveLength(4);
 });
 it('continues an answered partial demo dialogue with an explicit skip',()=>{
  const s=coastalArrivalDemoMoment('report','warehouse-first'),c=coastalArrivalConversation(s),ctx={id:c.id,turn:0,revision:s.revision,map:c.map,person:c.person};applyCoastalArrivalEvent(s,{type:'hear',...ctx},{demo:true});applyCoastalArrivalEvent(s,{type:'model',...ctx,line:c.turns[0].answer},{demo:true});expect(validateCoastalArrival(copy(s),{demo:true})).toEqual(s);expect(applyCoastalArrivalEvent(s,{type:'skip',id:'report',variant:'warehouse-first'},{demo:true})).toBe(true);expect(s.phase).toBe('reported');expect(s.attempts).toEqual([]);
 });
 it('has six purposeful connected places, six cast and adjacent reachable supports',()=>{
  expect(Object.keys(COASTAL_ARRIVAL_SPACES)).toHaveLength(6);expect(COASTAL_ARRIVAL_CAST).toHaveLength(6);
  for(const [id,space]of Object.entries(COASTAL_ARRIVAL_SPACES)){
   expect(space.ground).toHaveLength(space.h);expect(space.ground.every(r=>r.length===space.w)).toBe(true);expect(nativeSpaceBlocked(space,space.start.x,space.start.y)).toBe(false);
   const seen=new Set(),queue=[[space.start.x,space.start.y]];while(queue.length){const [x,y]=queue.shift(),k=`${x},${y}`;if(seen.has(k)||nativeSpaceBlocked(space,x,y)||space.people.some(p=>p.x===x&&p.y===y))continue;seen.add(k);queue.push([x+1,y],[x-1,y],[x,y+1],[x,y-1]);}
   for(const obj of [...space.objects,...space.people]){const b=obj.on?space.objects.find(x=>x.id===obj.on):obj;expect(b).toBeTruthy();let adjacent=false;for(let y=b.y-1;y<=b.y+(b.h||1);y++)for(let x=b.x-1;x<=b.x+(b.w||1);x++){const d=Math.max(b.x-x,0,x-b.x-(b.w||1)+1)+Math.max(b.y-y,0,y-b.y-(b.h||1)+1);if(d<=1&&seen.has(`${x},${y}`))adjacent=true;}if(obj.activity||obj.warp||obj.doors||space.people.includes(obj))expect(adjacent,`${id}:${obj.id}`).toBe(true);}
  }
 });
 it('retains exact local Kaikki evidence and separates 24 new definitions from existing reuses',()=>{
  const evidence=JSON.parse(readFileSync('docs/complete-game/coastalArrivalLexicon.json','utf8'));expect(evidence.sourceSha256).toBe('21109d073ba3c433d47f5621b8547268d1814f930c97c1d5da52d479a4dab549');expect(Object.keys(evidence.words)).toHaveLength(24);expect(Object.keys(evidence.verbFormEvidence)).toHaveLength(6);for(const v of Object.values(evidence.verbFormEvidence))expect(v.sourceForms.some(f=>f.form===v.exactSelectedForm)).toBe(true);expect(Object.keys(COASTAL_ARRIVAL_WORDS)).toHaveLength(24);expect(COASTAL_ARRIVAL_REGIONAL_ALLOCATION.reduce((n,s)=>n+s.newDefinitions,0)).toBe(140);
  for(const [id,w]of Object.entries(COASTAL_ARRIVAL_WORDS)){expect(NATIVE_WORDS[id]).toEqual(coastalArrivalTeachingDefinition(id,w));expect(w.ar).toBe(evidence.words[id].canonicalForm+'ٌ');expect(w.review).toBe('pending-native-review');expect(Object.entries(NATIVE_WORDS).some(([otherId,q])=>otherId!==id&&q.ar.normalize('NFD').replace(/\p{Mark}/gu,'')===w.ar.normalize('NFD').replace(/\p{Mark}/gu,''))).toBe(false);expect(w).not.toHaveProperty('audio');}
  for(const id of COASTAL_ARRIVAL_REUSES)expect(NATIVE_WORDS[id],id).toBeTruthy();for(const study of Object.values(COASTAL_ARRIVAL_STUDIES))for(const id of study.words)expect(COASTAL_ARRIVAL_WORDS[id]||NATIVE_WORDS[id],id).toBeTruthy();
 });
});
